const prisma = require('../lib/prisma');

const getAllEvents = async (req, res) => {
  try {
    const events = await prisma.event.findMany({
      orderBy: { date: 'asc' },
    });
    res.json(events);
  } catch (err) {
    console.error('Get events error:', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

const createEvent = async (req, res) => {
  try {
    const { title, description, date, location } = req.body;

    if (!title || !date || !location) {
      return res.status(400).json({ error: 'Titre, date et lieu sont requis' });
    }

    const event = await prisma.event.create({
      data: {
        title,
        description: description || null,
        date: new Date(date),
        location,
      },
    });

    res.status(201).json(event);
  } catch (err) {
    console.error('Create event error:', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await prisma.event.findUnique({ where: { id: parseInt(id) } });
    if (!event) {
      return res.status(404).json({ error: 'Événement non trouvé' });
    }

    await prisma.event.delete({ where: { id: parseInt(id) } });
    res.json({ message: 'Événement supprimé avec succès' });
  } catch (err) {
    console.error('Delete event error:', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

module.exports = { getAllEvents, createEvent, deleteEvent };
