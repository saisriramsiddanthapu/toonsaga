type Props = {
  status: string;
};

export default function StorySidebar({ status }: Props) {
  return (
    <aside className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

      <h3 className="mb-8 text-2xl font-bold">
        Information
      </h3>

      <div className="space-y-6">

        <div>
          <p className="text-gray-500">Creator</p>
          <h4 className="mt-2 font-semibold">
            Sai Sri Ram
          </h4>
        </div>

        <div>
          <p className="text-gray-500">Studio</p>
          <h4 className="mt-2 font-semibold">
            Toonsaga Originals
          </h4>
        </div>

        <div>
          <p className="text-gray-500">Status</p>
          <h4 className="mt-2 font-semibold text-red-500">
            {status}
          </h4>
        </div>

      </div>

    </aside>
  );
}