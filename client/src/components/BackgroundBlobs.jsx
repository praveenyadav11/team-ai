function BackgroundBlobs() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#6366F1] opacity-20 blur-3xl animate-float-slow" />
      <div className="absolute top-1/3 -right-40 `w-[28rem] h-[28rem]` rounded-full bg-[#8B5CF6] opacity-20 blur-3xl animate-float-slower" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-[#A5B4FC] opacity-25 blur-3xl animate-float-slow" />
    </div>
  );
}

export default BackgroundBlobs;
