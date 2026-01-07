"use client";

export default function ChatRoomPage({
  params,
}: {
  params: { roomId: string };
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-foreground mb-2">
        Chat #{params.roomId}
      </h1>
      <p className="text-muted-foreground mb-8">
        Trò chuyện với chủ nhà hoặc nhân viên
      </p>
      {/* Content will be added */}
    </div>
  );
}
