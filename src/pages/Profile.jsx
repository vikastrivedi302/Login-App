import { useSelector } from "react-redux";

export default function Profile() {
  const { user } = useSelector((state) => state.auth);

  if (!user)
    return (
      <h1 className="text-center mt-20 text-xl font-semibold">
        Please login first
      </h1>
    );

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 border rounded-xl shadow-md bg-white">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Profile</h1>
      <div className="space-y-3 text-gray-700">
        <p>
          <span className="font-semibold">Name:</span> {user.name}
        </p>
        <p>
          <span className="font-semibold">Email:</span> {user.email}
        </p>
      </div>
    </div>
  );
}
