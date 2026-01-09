import {connect} from 'react-redux'
import { deleteNote } from '../../redux/actions/noteActions'
// import style from './NoteItem.module.css'

function NoteItem({note, deleteNote, setEditingNoteId}){
    console.log(note)
    return(
        <div>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <button onClick={() => setEditingNoteId(note.id)}>Edit</button>
            <button onClick={() => deleteNote(note.id)}>Delete</button>
        </div>
    )
}

export default connect (null, {deleteNote})(NoteItem) //передали пропсом deleteNote

//mapStateToProps is null, all the time in the first position

// const mapDispatchToProps = {
//     deleteNote
// }
// export default connect (null, mapDispatchToProps)(NoteItem)

// function division(a,b){
//     return   a / b
// }
// division(null,5)
// division(5)