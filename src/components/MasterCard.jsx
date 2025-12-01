function MasterCard({ master }) {
  return (
    <div className="master-card">
      <div className="master-image">
        <img src={master.image || '/master-placeholder.jpg'} alt={master.name} />
        <div className="master-experience">{master.experience} лет опыта</div>
      </div>
      <div className="master-info">
        <h3 className="master-name">{master.name}</h3>
        <p className="master-specialty">{master.specialty}</p>
        <div className="master-skills">
          {master.skills.map((skill, index) => (
            <span key={index} className="skill-tag">{skill}</span>
          ))}
        </div>
        <div className="master-rating">
          {'★'.repeat(Math.floor(master.rating))}
          <span className="rating-value">{master.rating}</span>
        </div>
        <button className="btn btn-small">Записаться</button>
      </div>
    </div>
  )
}

export default MasterCard