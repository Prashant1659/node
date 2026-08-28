const escapeRegex = (value) => {
    const regexChars = ['.', '*', '+', '?', '^', '$', '{', '}', '(', ')', 
        '|', '[', ']', '\\']
    let str = "";
    for( let i = 0; i<value.length; i++){
        if(regexChars.includes(value[i])){
            str+='\\';
        }
        str+=value[i];
    }

    return str;
};

export {
    escapeRegex
}