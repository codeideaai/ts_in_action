let hello : String = 'hello world'
let app = document.querySelectorAll('.app')[0]
if(app) {
    app.innerHTML = hello.toString()
}