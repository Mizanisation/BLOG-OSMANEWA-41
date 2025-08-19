"use client";
import Image from "next/image";

const members = Array.from({ length: 15 }).map((_, i) => ({
  name: `Anggota ${i + 1}`,
  role: "Member",
  image: "/profile.svg"
}));

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4 text-[var(--foreground)]">Tentang Kami</h1>
        <p className="text-center text-lg text-[var(--muted-green)] mb-10">Kami adalah tim OSIS Matsanewa yang berdedikasi untuk memajukan sekolah dan mendukung kegiatan siswa secara aktif dan kreatif.</p>
        <div className="flex flex-col gap-20 pb-4">
          {members.map((member, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow p-20 flex flex-col md:flex-row items-center w-full max-w-6xl mx-auto">
              {idx % 2 === 0 ? (
                <>
                  <Image src={member.image} alt={member.name} width={120} height={120} className="rounded-full object-cover mb-4 md:mb-0 md:mr-8" />
                  <div className="flex-1 text-left">
                    <span className="font-bold text-2xl mb-2 text-gray-900 block">{member.name}</span>
                    <span className="text-lg text-gray-500 mb-4 block">{member.role}</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex-1 text-left md:text-right md:mr-8">
                    <span className="font-bold text-2xl mb-2 text-gray-900 block">{member.name}</span>
                    <span className="text-lg text-gray-500 mb-4 block">{member.role}</span>
                  </div>
                  <Image src={member.image} alt={member.name} width={120} height={120} className="rounded-full object-cover mb-4 md:mb-0" />
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
