function RadhaNaamSmaran() {
  const videoIds = [
    "Uk0f_F_qTRI",
    "pt3VIZl0Pys",
  ];

  return (
    <div>
      <h3>Radha Naam Marg By Guru Ji🙏</h3>

      {videoIds.map((id, index) => (
        <iframe
          key={index}
          width="100%"
          height="400"
          src={`https://www.youtube.com/embed/${id}`}
          title={`Radha Naam Smaran ${index + 1}`}
          frameBorder="0"
          allowFullScreen
          style={{ marginBottom: "20px" }}
        ></iframe>
      ))}
    </div>
  );
}

export default RadhaNaamSmaran;
