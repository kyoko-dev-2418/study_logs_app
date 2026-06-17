import type { StudyRecord, StudyRecordRequest } from "../types/appTypes";

// GET
export const getStudyRecords = async (): Promise<StudyRecord[]> => {
  
  try {
    const response = await fetch("http://localhost:5000/studyRecords");
    if (!response.ok) {
      throw new Error("データの取得に失敗しました。");
    }
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
    throw new Error("データの取得処理でエラーが発生しました。",{cause:error});
  }
};

// POST
export const postStudyRecords=async(records:StudyRecordRequest):Promise<StudyRecord>=>{
try{
const Request = await fetch("http://localhost:5000/studyRecords",{
  method: "POST",
  body:JSON.stringify(records)
});
    if (!Request.ok) {
      throw new Error("データの登録に失敗しました。");
    }
    const data = await Request.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
    throw new Error("データの登録処理でエラーが発生しました。",{cause:error});
  }
};

// PUT
export const putStudyRecord=async(record:StudyRecord,id:string):Promise<StudyRecord>=>{
try{
const Request = await fetch(`http://localhost:5000/studyRecords/${id}`,{
  method: "PUT",
  body:JSON.stringify(record)
});
    if (!Request.ok) {
      throw new Error("データの更新に失敗しました。");
    }
    const data = await Request.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
    throw new Error("データの更新処理でエラーが発生しました。",{cause:error});
  }
};

// DELETE
export const deleteStudyRecord=async(id:string):Promise<StudyRecord>=>{
try{
const Request = await fetch(`http://localhost:5000/studyRecords/${id}`,{
  method: "DELETE",
});
    if (!Request.ok) {
      throw new Error("データの削除に失敗しました。");
    }
    const data = await Request.json();
    console.log("delete");
    return data;
  } catch (error) {
    console.error(error);
    throw new Error("データの削除処理でエラーが発生しました", { cause: error });
  }
};