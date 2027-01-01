import type { ReactNode } from "react";

function PageHeader({ title, children }: { title: ReactNode; children: ReactNode }) {
    return (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 sm:mb-7">
            <h1 className="text-[clamp(27px,2.5vw,38px)] leading-[1.18] font-[660] tracking-[-.045em]">{title}</h1>
            {children}
        </div>
    );
}

export default PageHeader;
