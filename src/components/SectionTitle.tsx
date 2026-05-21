interface sectionTitleProps{
    img:string;
    text:string;
}
export const SectionTitle = ({img,text}:sectionTitleProps) => {
  return (
    <div className="flex gap-2 items-center mb-6">
      <img src={img} className="w-[20px] h-[20px]" alt="アイコン" />
      <h2 className="font-bold text-lg">{text}</h2>
    </div>
  );
};



