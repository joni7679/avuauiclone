// Button.jsx
const Button = ({
    text,
    bg,
    textColor,
    className = "",
    onClick,
}) => {
    return (
        <button
            onClick={onClick}
            className={`
        px-[32px] py-[16px] 
        rounded-[18px] 
        text-[16px] font-[600] 
        transition-all duration-300 
        ${bg} ${textColor} ${className}
      `}
        >
            {text}
        </button>
    );
};

export default Button;