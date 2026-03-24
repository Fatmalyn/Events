const prisma = require('../lib/prisma');

const registerToEvent = async (req, res) => {
  try {
    const eventId = parseInt(req.params.id);
    const clientId = req.user.id;

    const event = await prisma.event.findUnique({ where: { id: eventId } });
    if (!event) {
      return res.status(404).json({ error: 'Événement non trouvé' });
    }

    const existingRegistration = await prisma.registration.findUnique({
      where: { clientId_eventId: { clientId, eventId } },
    });

    if (existingRegistration) {
      return res.status(409).json({ error: 'Vous êtes déjà inscrit à cet événement' });
    }

    const registration = await prisma.registration.create({
      data: { clientId, eventId },
    });

    res.status(201).json({ message: 'Inscription réussie', registration });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

const getEventRegistrations = async (req, res) => {
  try {
    const eventId = parseInt(req.params.id);

    const event = await prisma.event.findUnique({ where: { id: eventId } });
    if (!event) {
      return res.status(404).json({ error: 'Événement non trouvé' });
    }

    const registrations = await prisma.registration.findMany({
      where: { eventId },
      include: {
        client: {
          select: { id: true, name: true, email: true, createdAt: true },
        },
      },
      orderBy: { registeredAt: 'desc' },
    });

    const clients = registrations.map((r) => ({
      ...r.client,
      registeredAt: r.registeredAt,
    }));

    res.json(clients);
  } catch (err) {
    console.error('Get registrations error:', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

module.exports = { registerToEvent, getEventRegistrations };
