class UI{
    constructor(){}

    shortenText( text, ilength=20){
        const tl = text.length;
        return tl >ilength? `${text.substring(0,ilength)}...`:text;

    }
    formatNumber(num) {
      return new Intl.NumberFormat('en-US', {
        notation: 'compact',
        maximumFractionDigits: 2
      }).format(num);
    }
}
const ui = new UI();
export default ui;