import { useState } from "react";
import { data } from "./data";
import "./style.css";

const Accoridian = () => {
  function handleSingleSelection(getCurrentId) {
    setSelected(getCurrentId === selected ? null : getCurrentId);
  }

  function handleMiltiSelection(getCurrentId) {
    let copyMultiple = [...multiple];
    const findIndexOfCuurentId = copyMultiple.indexOf(getCurrentId)

    console.log(findIndexOfCuurentId);
    if(findIndexOfCuurentId === -1) copyMultiple.push(getCurrentId)
        else copyMultiple.splice(findIndexOfCuurentId, 1)

    setMultible(copyMultiple)
  }

  const [selected, setSelected] = useState(null);
  const [multiSelection, setMultiSelection] = useState(false);
  const [multiple, setMultible] = useState([]);

  console.log(selected,multiple);
  return (
    <div className="wrapper">
      <button onClick={() => setMultiSelection(!multiSelection)}>
        Enable MultiSelection
      </button>
      <div className="accoridian">
        {data && data.length > 0 ? (
          data.map((dataItem) => (
            <div className="item">
              <div
                onClick={
                  multiSelection
                    ? () => handleMiltiSelection(dataItem.id)
                    : () => handleSingleSelection(dataItem.id)
                }
                className="title"
              >
                <h3>{dataItem.question}</h3>
                <span>+</span>
              </div>
                {
                    multiSelection ?
                    multiple.indexOf(dataItem.id) !== -1 && (
                        <div className="content">{dataItem.answer}</div>
                    )
                    : selected === dataItem.id && (
                <div className="content">{dataItem.answer}</div>
              )}
              
            {/* //   {selected === dataItem.id ? (
            //     <div className="content">{dataItem.answer}</div>
            //   ) : null} */}
            </div>
          ))
        ) : (
          <div>Data not Found</div>
        )}
      </div>
    </div>
  );
};

export default Accoridian;
