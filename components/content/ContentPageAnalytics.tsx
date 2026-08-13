"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

type BlogPageAnalyticsProps = {
  page: "blog";
  articleCount: number;
};

type GlossaryPageAnalyticsProps = {
  page: "glossary";
  termCount: number;
};

type ContentPageAnalyticsProps =
  | BlogPageAnalyticsProps
  | GlossaryPageAnalyticsProps;

export function ContentPageAnalytics(props: ContentPageAnalyticsProps) {
  useEffect(() => {
    if (props.page === "blog") {
      posthog.capture("blog_page_viewed", {
        article_count: props.articleCount,
      });
      return;
    }

    posthog.capture("glossary_page_viewed", {
      term_count: props.termCount,
    });
  }, [props]);

  return null;
}
