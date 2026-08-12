import "./Button.css"

type ButtonProps = {
    size: string;
    content: string;
    isSelected: boolean;
    leftEdge: boolean;
    rightEdge: boolean;
    onClick: () => void;
}

export const Button = ({size, content, isSelected, leftEdge, rightEdge, onClick}: ButtonProps) => {
    let cn = "button"
    cn += isSelected ? " selected" : "";
    cn += leftEdge ? " left-edge" : rightEdge ? " right-edge" : "";
    cn += ` button--${size}`;

    return (    
        <button className={cn} onClick={onClick} type="button">{content}</button>
    );
}