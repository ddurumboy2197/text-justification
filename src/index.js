function fullJustify(words, maxWidth) {
    let result = [];
    let currentLine = [];
    let currentWidth = 0;

    for (let word of words) {
        if (currentWidth + word.length + currentLine.length > maxWidth) {
            result.push(justifyLine(currentLine, maxWidth));
            currentLine = [];
            currentWidth = 0;
        }
        currentLine.push(word);
        currentWidth += word.length;
    }

    if (currentLine.length > 0) {
        let lastLine = currentLine.join(' ');
        let spaces = maxWidth - lastLine.length;
        let spaceBetween = Math.floor(spaces / (currentLine.length - 1));
        let extraSpace = spaces % (currentLine.length - 1);

        let justifiedLine = '';
        for (let i = 0; i < currentLine.length; i++) {
            justifiedLine += currentLine[i];
            if (i < currentLine.length - 1) {
                justifiedLine += ' '.repeat(spaceBetween + (i < extraSpace ? 1 : 0));
            }
        }
        result.push(justifiedLine);
    }

    return result;
}

function justifyLine(words, maxWidth) {
    let justifiedLine = words.join(' ');
    let spaces = maxWidth - justifiedLine.length;
    let spaceBetween = Math.floor(spaces / (words.length - 1));
    let extraSpace = spaces % (words.length - 1);

    let justifiedLine2 = '';
    for (let i = 0; i < words.length; i++) {
        justifiedLine2 += words[i];
        if (i < words.length - 1) {
            justifiedLine2 += ' '.repeat(spaceBetween + (i < extraSpace ? 1 : 0));
        }
    }
    return justifiedLine2;
}

let words = ["This", "is", "an", "example", "of", "text", "justification."];
let maxWidth = 16;
console.log(fullJustify(words, maxWidth));
