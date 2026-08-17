import { motion } from 'framer-motion'
import './StorySection.css'

const milestones = [
  {
    icon: '☎',
    date: '22 / 12 / 2024',
    title: 'أول مرة اتكلمنا',
    text: 'يوم ما اتكلمنا فيه أول مرة، ومكنتش أعرف إنه هيبقى بداية أحلى حاجة في حياتي',
  },
  {
    icon: '♥',
    date: '23 / 1 / 2025 — 4 الفجر',
    title: 'أول مرة قلتلك بحبك',
    text: 'الساعة 4 الفجر، وأنا مش قادر أستحمل المشاعر دي جوايا، قلتلك بحبك لأول مرة',
  },
  {
    icon: '✦',
    date: '21 / 9 / 2025',
    title: 'يومنا',
    text: 'اليوم اللي كل حاجة فيه اتغيّرت، وابتدت قصتنا الحقيقية من هنا',
  },
]

export default function StorySection() {
  return (
    <section className="story-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="section-tag">قصتنا</span>
        <h2 className="section-title">لحظات مش هتتنسى</h2>
        <p className="section-subtitle">كل تاريخ من دول محفور في قلبي ♥</p>
      </motion.div>

      <div className="story-timeline">
        {milestones.map((item, i) => (
          <motion.div
            key={i}
            className="story-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
          >
            <span className="story-icon">{item.icon}</span>
            <span className="story-date">{item.date}</span>
            <h3 className="story-title">{item.title}</h3>
            <p className="story-text">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
