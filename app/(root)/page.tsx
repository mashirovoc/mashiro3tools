import { Suspense } from "react";
import RootClientPage from "./RootClientPage";

const page = () => {
  return (
    <Suspense>
      <RootClientPage />
    </Suspense>
  );
};

export default page;
