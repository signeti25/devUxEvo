export class message {
  constructor(id, title, content, createdAt) {
    this.id = id
    this.title = title
    this.content = content
    this.createdAt = Date.now()
  }
}
