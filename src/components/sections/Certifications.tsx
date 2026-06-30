import { motion } from "framer-motion";
import SectionTitle from "../ui/SectionTitle";
import CertificateCard from "../ui/CertificateCard";
import { certifications } from "../../data/certifications";
import { staggerContainer, viewportOnce } from "../../utils/animations";

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding relative">
      <div className="section-container">
        <SectionTitle
          eyebrow="Credentials"
          title="Certifications &"
          highlight="courses"
          description="Structured learning that backs up the projects — from cloud fundamentals to applied data analysis."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {certifications.map((cert) => (
            <CertificateCard key={cert.id} certification={cert} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
