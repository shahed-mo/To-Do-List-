import React from 'react'
import Button from '@mui/material/Button';

const FilterButtons = ({ Setfilter }) => {
  return (
    <div className="buttons" style={{ display:"flex", gap:"10px" }}>
      <Button variant="outlined" size="small" onClick={() => Setfilter("all")}>All</Button>
      <Button variant="outlined" size="small" onClick={() => Setfilter("completed")}>Completed</Button>
      <Button variant="outlined" size="small" onClick={() => Setfilter("uncompleted")}>UnCompleted</Button>
    </div>
  )
}

export default FilterButtons
