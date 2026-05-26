import { FormView } from "../../components/FormView"
import { SectionTitle } from "../../components/SectionTitle"

export const EditForm=()=>{
    return (
        <div>
            <SectionTitle img={"/edit-b.png"} text={"編集"} />
            <FormView/>
        </div>
    )
}