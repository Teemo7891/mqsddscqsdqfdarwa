export default function RSVPSection() {
  return (
    <section id="rsvp" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1920&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-charcoal/85 backdrop-blur-[2px]" />

      <div className="max-w-3xl mx-auto px-6 relative z-10">
      </div>
    </section>
  );
}
