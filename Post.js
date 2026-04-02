import mongosee from 'mongosee';

const Post = new mongosee.Schema({
    author: {type: String, requied: true},
    title: {type: String, requied: true},
    content: {type: String, requied: true},
    picture: {type: String}
})

export default mongosee.model('Post', Post)