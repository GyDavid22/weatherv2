export const formatDisplayName = (name: string, country: string, state?: string) => {
    return `${name}${state ? `, ${state}` : ''} | ${country}`;
};

export const upperCaseFirstLetter = (s?: string) => {
    if (!s) {
       return ''; 
    }
    return s.charAt(0).toUpperCase() + s.slice(1);
}

export const formatTime = (d: Date) => {
    return d.getHours().toString() + ':' + d.getMinutes().toString().padStart(2, '0');
};
