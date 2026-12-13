'use client';

import React, { useEffect } from 'react'
import { Facebook, Instagram, Youtube, ExternalLink } from 'lucide-react'
import SEO from '../components/SEO'

function NewsEventsPage() {
    useEffect(() => {
        if (typeof window !== 'undefined' && window.FB) {
            window.FB.XFBML.parse();
        }
    }, []);

    return (
        <div className="page-transition">
            <SEO
                title="News and Events"
                description="Stay updated with the latest news, events, and announcements from Global Academy Secondary School. Never miss an important school update."
            />
            <section className="ga-page-header">
                <div className="container">
                    <div className="section-header center pt-20">
                        <span className="ga-section-subtitle">Stay Connected</span>
                        <h1 className="text-gradient ga-mobile-h1">
                            News &amp; Events
                        </h1>
                        <p className="lead-text" style={{ maxWidth: '600px', margin: '0 auto', opacity: 0.9 }}>
                            Catch up on the latest happenings, school announcements, and events directly from our official channels.
                        </p>
                    </div>
                </div>
            </section>

            <section className="ga-section ga-bg-light">
                <div className="container" style={{ maxWidth: '720px' }}>
                    <div className="glass" style={{
                        padding: '1.25rem 1.5rem',
                        borderRadius: 'var(--radius-lg)',
                        background: 'white',
                        border: '1px solid var(--line)',
                        marginBottom: '2rem',
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '1rem',
                    }}>
                        <span style={{ fontWeight: '600', color: '#0f172a', fontSize: '0.95rem' }}>
                            Official School Channels
                        </span>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                            <a href="https://www.facebook.com/globalacademy.edu.np" target="_blank" rel="noopener noreferrer" className="btn-secondary-custom" style={{ padding: '0.45rem 0.9rem', fontSize: '0.85rem' }}>
                                <Facebook size={15} /> Facebook <ExternalLink size={13} />
                            </a>
                            <a href="https://www.instagram.com/globalacademy.edu.np/" target="_blank" rel="noopener noreferrer" className="btn-secondary-custom" style={{ padding: '0.45rem 0.9rem', fontSize: '0.85rem' }}>
                                <Instagram size={15} /> Instagram <ExternalLink size={13} />
                            </a>
                            <a href="https://www.youtube.com/@globalacademymnr" target="_blank" rel="noopener noreferrer" className="btn-secondary-custom" style={{ padding: '0.45rem 0.9rem', fontSize: '0.85rem' }}>
                                <Youtube size={15} /> YouTube <ExternalLink size={13} />
                            </a>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <iframe
                            src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fglobalacademy.edu.np%2F&tabs=timeline&width=500&height=900&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId"
                            width="500"
                            height="900"
                            style={{ border: 'none', overflow: 'hidden', width: '100%', maxWidth: '500px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', background: 'white' }}
                            scrolling="no"
                            frameBorder="0"
                            allowFullScreen={true}
                            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                            title="Global Academy News Feed"
                        ></iframe>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default NewsEventsPage
