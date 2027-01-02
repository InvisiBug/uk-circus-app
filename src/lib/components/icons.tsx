import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 md:h-4.5 md:w-4.5" {...props}>
      {children}
    </svg>
  );
}

export function HomeIcon(props: IconProps) {
  return <Icon {...props}><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-7h6v7" /></Icon>;
}

export function InfoIcon(props: IconProps) {
  return <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></Icon>;
}

export function WorkshopsIcon(props: IconProps) {
  return <Icon {...props}><path d="M4 19 20 5M6 5l12 14" /><circle cx="4.5" cy="19.5" r="2" /><circle cx="19.5" cy="4.5" r="2" /></Icon>;
}

export function FavouritesIcon(props: IconProps) {
  return <Icon {...props}><path d="M20.8 8.7c0 5.3-8.8 11.3-8.8 11.3S3.2 14 3.2 8.7a4.5 4.5 0 0 1 8.8-1.4 4.5 4.5 0 0 1 8.8 1.4Z" /></Icon>;
}

export function StoresIcon(props: IconProps) {
  return <Icon {...props}><path d="M4 10h16l-1-6H5zM5 10v10h14V10" /><path d="M9 20v-6h6v6M4 10c0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0" /></Icon>;
}

export function AdminIcon(props: IconProps) {
  return <Icon {...props}><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="5" rx="1.5" /><rect x="13" y="10" width="8" height="11" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /></Icon>;
}

export function UserIcon(props: IconProps) {
  return <Icon {...props}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></Icon>;
}
