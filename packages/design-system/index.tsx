import type {ReactNode} from 'react';
export function Action({href,children}:{href:string;children:ReactNode}){return <a href={href} className="inline-flex min-h-11 items-center justify-center border border-current px-5 py-3 font-display text-sm not-italic transition-colors duration-button hover:bg-accent hover:text-on-accent motion-reduce:transition-none">{children}</a>}
