"use client";

import React from "react";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import blogStyles from "@/styles/blogdetail.module.css";

const WritingDetails = ({ article }) => {
    if (!article) return <div>Loading...</div>;

    const { content } = article;

    return (
        <Box className={blogStyles.blog_container}>
            <Box className={blogStyles.blog_landing} sx={{ width: "100%", display: "flex", justifyContent: "center" }}>
                <Box className={blogStyles.blog_body} sx={{ width: "50%", paddingTop: "100px", paddingBottom: "60px" }}>

                    {/* Back link */}
                    <Link href="/writings">
                        <h1 className={blogStyles.back_link}>
                            <KeyboardBackspaceIcon className={blogStyles.back_link} /> All Articles
                        </h1>
                    </Link>

                    {/* Header */}
                    <Box className={blogStyles.blog_header}>
                        <Box className={blogStyles.blog_meta}>
                            {article.platform && (
                                <span className={blogStyles.blog_platform}>{article.platform}</span>
                            )}
                            {article.date && (
                                <span className={blogStyles.blog_date}>{article.date}</span>
                            )}
                        </Box>
                        <h1 className={blogStyles.blog_title}>{article.title}</h1>
                        <Typography className={blogStyles.blog_desc}>
                            {article.description}
                        </Typography>
                    </Box>

                    {/* Hero banner image */}
                    {article.thumbnail && (
                        <Box className={blogStyles.blog_hero}>
                            <Image src={article.thumbnail} alt={article.title} width={800} height={420} quality={100} priority />
                        </Box>
                    )}

                    {/* Tech stack tags */}
                    {content?.techStack && (
                        <Box className={blogStyles.blog_tags}>
                            {content.techStack.map((tech, i) => (
                                <span key={i} className={blogStyles.blog_tag}>{tech}</span>
                            ))}
                        </Box>
                    )}

                    <Box className={blogStyles.blog_divider} />

                    {/* Overview */}
                    {content?.overview && (
                        <Box className={blogStyles.blog_section}>
                            <h2 className={blogStyles.section_title}>Overview</h2>
                            <Typography className={blogStyles.section_text}>
                                {content.overview}
                            </Typography>
                        </Box>
                    )}

                    {/* Architecture & Components */}
                    {content?.architecture && content.architecture.length > 0 && (
                        <Box className={blogStyles.blog_section}>
                            <h2 className={blogStyles.section_title}>Architecture & Components</h2>
                            <Box className={blogStyles.arch_list}>
                                {content.architecture.map((item, i) => (
                                    <Box key={i} className={blogStyles.arch_item}>
                                        <Box className={blogStyles.arch_icon}>📦</Box>
                                        <Box>
                                            <h4 className={blogStyles.arch_name}>{item.name}</h4>
                                            <Typography className={blogStyles.arch_desc}>
                                                {item.desc}
                                            </Typography>
                                        </Box>
                                    </Box>
                                ))}
                            </Box>
                        </Box>
                    )}

                    {/* Prerequisites */}
                    {content?.prerequisites && content.prerequisites.length > 0 && (
                        <Box className={blogStyles.blog_section}>
                            <h2 className={blogStyles.section_title}>Prerequisites</h2>
                            <ul className={blogStyles.prereq_list}>
                                {content.prerequisites.map((item, i) => (
                                    <li key={i} className={blogStyles.prereq_item}>{item}</li>
                                ))}
                            </ul>
                        </Box>
                    )}

                    {/* Usage Guide */}
                    {content?.usageSteps && content.usageSteps.length > 0 && (
                        <Box className={blogStyles.blog_section}>
                            <h2 className={blogStyles.section_title}>Usage Guide</h2>
                            <Box className={blogStyles.steps_list}>
                                {content.usageSteps.map((step, i) => (
                                    <Box key={i} className={blogStyles.step_item}>
                                        <span className={blogStyles.step_number}>{i + 1}</span>
                                        <Box className={blogStyles.step_content}>
                                            {step.heading && (
                                                <h4 className={blogStyles.step_heading}>{step.heading}</h4>
                                            )}
                                            <Typography className={blogStyles.step_text}>
                                                {typeof step === "string" ? step : step.description}
                                            </Typography>
                                            {step.codeSnippet && (
                                                <pre className={blogStyles.code_block}>
                                                    <code>{step.codeSnippet}</code>
                                                </pre>
                                            )}
                                        </Box>
                                    </Box>
                                ))}
                            </Box>
                        </Box>
                    )}

                    {/* Data Schema */}
                    {content?.dataSchema && content.dataSchema.length > 0 && (
                        <Box className={blogStyles.blog_section}>
                            <h2 className={blogStyles.section_title}>Data Schema</h2>
                            <Box className={blogStyles.schema_table}>
                                <Box className={blogStyles.schema_header}>
                                    <span>Field</span>
                                    <span>Description</span>
                                </Box>
                                {content.dataSchema.map((row, i) => (
                                    <Box key={i} className={blogStyles.schema_row}>
                                        <code className={blogStyles.schema_field}>{row.field}</code>
                                        <span className={blogStyles.schema_desc}>{row.desc}</span>
                                    </Box>
                                ))}
                            </Box>
                        </Box>
                    )}

                </Box>
            </Box>
        </Box>
    );
};

export default WritingDetails;
