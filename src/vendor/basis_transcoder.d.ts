// Types for the default export that vite-plugin-basis.ts appends to the script.
import type { BasisModule } from "basis-universal";

declare const BASIS: (config: Partial<BasisModule>) => Promise<BasisModule>;
export default BASIS;
