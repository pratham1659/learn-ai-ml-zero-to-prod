"""Streamlit UI for the Multi-Agent Research Pipeline (clean Material icons & live status).

How to Run:
    source venv/bin/activate
    streamlit run 06_AgenticAI/projects/02_multi_agent_research/app.py
"""

import streamlit as st
from agents import build_reader_agent, build_search_agent, writer_chain, critic_chain

# 1. Page setup
st.set_page_config(
    page_title="Multi-Agent Research",
    page_icon=":material/science:",
    layout="centered",
)
st.title(":material/science: Multi-Agent Research Assistant")
st.caption("Live 4-stage pipeline: Search Agent -> Reader Agent -> Writer Agent -> Critic Agent.")

with st.form("research_form"):
    topic = st.text_input("Enter a research topic:", placeholder="e.g. Latest breakthroughs in AI Agents 2026")
    submitted = st.form_submit_button("Start Research", icon=":material/play_arrow:", type="primary")

if submitted:
    if not topic.strip():
        st.warning("Please enter a research topic first.", icon=":material/warning:")
    else:
        # 2. Sequential terminal-style agent status (Calling -> Working -> Completed)
        with st.status("Calling Agent 1: Search Agent (web_search)...", expanded=True) as s1:
            st.write(":material/search: Search Agent is searching the web...")
            search_agent = build_search_agent()
            search_result = search_agent.invoke({
                "messages": [("user", f"Find recent, reliable and detailed information about: {topic}")]
            })
            search_text = search_result["messages"][-1].content
            s1.update(label="Agent 1 · Search Agent completed", state="complete", expanded=False)

        with st.status("Calling Agent 2: Reader Agent (scrape_url)...", expanded=True) as s2:
            st.write(":material/language: Reader Agent is scraping top URL...")
            reader_agent = build_reader_agent()
            reader_result = reader_agent.invoke({
                "messages": [(
                    "user",
                    f"Based on the following search results about '{topic}', "
                    f"pick the most relevant URL and scrape it for deeper content.\n\n"
                    f"Search Results:\n{search_text[:800]}"
                )]
            })
            scraped_text = reader_result["messages"][-1].content
            s2.update(label="Agent 2 · Reader Agent completed", state="complete", expanded=False)

        with st.status("Calling Agent 3: Writer Agent (writer_chain)...", expanded=True) as s3:
            st.write(":material/edit_note: Writer Agent is drafting the report...")
            research_combined = f"SEARCH RESULTS:\n{search_text}\n\nDETAILED SCRAPED CONTENT:\n{scraped_text}"
            report = writer_chain.invoke({"topic": topic, "research": research_combined})
            s3.update(label="Agent 3 · Writer Agent completed", state="complete", expanded=False)

        # 3. Final Research Report
        st.subheader(":material/article: Final Research Report")
        st.markdown(report)

        with st.status("Calling Agent 4: Critic Agent (critic_chain)...", expanded=True) as s4:
            st.write(":material/rate_review: Critic Agent is reviewing the report...")
            feedback = critic_chain.invoke({"report": report})
            s4.update(label="Agent 4 · Critic Agent completed", state="complete", expanded=False)

        # 4. Critic Review & Intermediate Trace
        st.divider()
        st.subheader(":material/fact_check: Critic Review")
        st.markdown(feedback)

        with st.expander("Agent Trace (Search & Scraped Notes)", icon=":material/terminal:"):
            st.markdown("**Search Agent Output:**")
            st.write(search_text)
            st.divider()
            st.markdown("**Reader Agent Output:**")
            st.write(scraped_text)
