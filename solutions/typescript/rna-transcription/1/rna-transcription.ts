export function toRna(ADN: string) {
    let ARN: string = '';
    for (const nuc of ADN) {
        switch (nuc) {
            case 'G':
                ARN += 'C';
                break;
            case 'C':
                ARN += 'G';
                break;
            case 'T':
                ARN += 'A';
                break;
            case 'A':
                ARN += 'U';
                break;
            default:
                throw new Error('Invalid input DNA.');
        }
    }
    return ARN;
}