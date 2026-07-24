'use client'

import React from 'react'
import { Box, Typography } from '@mui/material'
import Link from 'next/link'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import wrstyle from '@/styles/writings.module.css'
import { writings } from '@/data/writings'

const Writings = () => {
    return (
        <Box className={wrstyle.writings_container}>
            <Box sx={{ width: "100%", display: "flex", justifyContent: "center" }}>
                <Box sx={{ width: "70%", paddingTop: "100px", paddingBottom: "30px" }}>

                    {/* Heading */}
                    <Box className={wrstyle.wr_heading}>
                        <h1>Blog</h1>
                        <Typography component="p">
                            Technical writings, tutorials, and articles I&apos;ve published across the web.
                        </Typography>
                    </Box>

                    {/* Articles list */}
                    {writings.length > 0 ? (
                        <Box className={wrstyle.wr_articles}>
                            {writings.map((article) => {
                                // If there's an external URL, link externally; otherwise link to detail page
                                const href = article.url || `/writings/${article.slug}`
                                const isExternal = !!article.url

                                return (
                                    <Link
                                        key={article.id}
                                        href={href}
                                        target={isExternal ? "_blank" : "_self"}
                                        rel={isExternal ? "noopener noreferrer" : undefined}
                                        className={wrstyle.wr_article_card}
                                    >
                                        {/* Thumbnail */}
                                        <Box className={wrstyle.wr_article_thumb}>
                                            {article.thumbnail ? (
                                                <img src={article.thumbnail} alt={article.title} />
                                            ) : (
                                                <Box className={wrstyle.wr_article_thumb_placeholder}>✍️</Box>
                                            )}
                                        </Box>

                                        {/* Text */}
                                        <Box className={wrstyle.wr_article_content}>
                                            <Box className={wrstyle.wr_article_meta}>
                                                {article.platform && (
                                                    <span className={wrstyle.wr_article_platform}>{article.platform}</span>
                                                )}
                                                {article.date && (
                                                    <span className={wrstyle.wr_article_date}>{article.date}</span>
                                                )}
                                            </Box>
                                            <h3 className={wrstyle.wr_article_title}>{article.title}</h3>
                                            {article.description && (
                                                <p className={wrstyle.wr_article_desc}>{article.description}</p>
                                            )}
                                            <span className={wrstyle.wr_read_link}>
                                                {isExternal ? (
                                                    <>Read Article <OpenInNewIcon sx={{ fontSize: 14 }} /></>
                                                ) : (
                                                    <>Read More <ArrowForwardIcon sx={{ fontSize: 14 }} /></>
                                                )}
                                            </span>
                                        </Box>
                                    </Link>
                                )
                            })}
                        </Box>
                    ) : (
                        <Box className={wrstyle.wr_empty}>
                            <Box className={wrstyle.wr_empty_icon}>📝</Box>
                            <h3>Coming Soon</h3>
                            <p>Articles and technical writings will appear here.</p>
                        </Box>
                    )}

                </Box>
            </Box>
        </Box>
    )
}

export default Writings
