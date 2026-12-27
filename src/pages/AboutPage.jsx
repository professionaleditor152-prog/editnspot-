import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import NumbersStrip from '../components/NumbersStrip';
import ExperienceTimeline from '../components/ExperienceTimeline';
import ClientsSection from '../components/ClientsSection';
import VideoTestimonials from '../components/VideoTestimonials';
import ClosingCTA from '../components/ClosingCTA';
import { SEED_CLIENTS, SEED_INDUSTRIES } from '../data/seed';
import './Pages.css';

export default function AboutPage({
  settings = {},
  numbers = [],
  experience = [],
  skills = [],
  skillCategories = [],
  videos = [],
  testimonials = [],
  socialLinks = [],
  onOpenModal,
}) {
  return (
    <div className="ve-route-view">
      <Breadcrumbs pathname="/about" />

      <section className="ve-sp-hero">
        <div className="ve-container">
          <p className="ve-eyebrow">About EDITNSPOT</p>
          <h1 className="ve-h1">
            Creative Precision by <em>Naveen Kumar</em>
          </h1>
          <p className="ve-sub" style={{ margin: '14px auto 0' }}>
            Founder of EDITNSPOT — blending retention-first video editing, website development, content writing, and
            brand marketing for 49+ hospitals, cinema stars, agencies &amp; growing businesses across India, Singapore,
            and Malaysia.
          </p>
          <div className="ve-sp-proof" style={{ gap: '8px' }}>
            <img
              src="/singapore-experience.png"
              alt="Singapore Work Experience"
              width={20}
              height={20}
              style={{ borderRadius: '50%' }}
            />
            <span>Gained International Singapore Work Experience</span>
          </div>
          <div className="ve-sp-cta-row">
            <Link to="/portfolio" className="ve-sp-btn-primary">
              Browse Portfolio →
            </Link>
            <Link to="/contact" className="ve-sp-btn-ghost">
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>

      <NumbersStrip numbers={numbers} />

      <ExperienceTimeline
        experience={experience}
        skills={skills}
        skillCategories={skillCategories}
        videos={videos}
        phone={settings.phone}
        onOpenModal={onOpenModal}
      />

      <ClientsSection
        settings={settings}
        clients={SEED_CLIENTS}
        industries={SEED_INDUSTRIES}
        onOpenModal={onOpenModal}
      />

      <VideoTestimonials
        testimonials={testimonials}
        clients={SEED_CLIENTS}
        videos={videos}
        onOpenModal={onOpenModal}
        showRing={false}
      />

      <ClosingCTA settings={settings} socialLinks={socialLinks} />
    </div>
  );
}
