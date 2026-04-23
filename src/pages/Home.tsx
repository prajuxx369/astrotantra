import Hero from '../components/Hero';
import Philosophy from '../components/Philosophy';
import Experience from '../components/Experience';
import AstrologySystems from '../components/AstrologySystems';
import ConsultationAreas from '../components/ConsultationAreas';
import ConsultationProcess from '../components/ConsultationProcess';

export default function Home() {
    return (
        <div className="flex flex-col gap-32 pb-40">
            <Hero />
            <Philosophy />
            <Experience />
            <AstrologySystems />
            <ConsultationAreas />
            <ConsultationProcess />
        </div>
    );
}
