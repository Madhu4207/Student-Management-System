const createController = (Model) => {

    // CREATE
    const create = async (req, res) => {
        try {
            const data = await Model.create(req.body);
            res.status(201).json(data);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    // GET ALL
    const getAll = async (req, res) => {
        try {
            const data = await Model.find();
            res.status(200).json(data);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    // GET BY ID
    const getById = async (req, res) => {
        try {
            const data = await Model.findById(req.params.id);

            if (!data) {
                return res.status(404).json({ message: "Data not found" });
            }

            res.status(200).json(data);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    // UPDATE
    const update = async (req, res) => {
        try {
            const data = await Model.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true, runValidators: true }
            );

            if (!data) {
                return res.status(404).json({ message: "Data not found" });
            }

            res.status(200).json(data);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    // DELETE
    const remove = async (req, res) => {
        try {
            const data = await Model.findByIdAndDelete(req.params.id);

            if (!data) {
                return res.status(404).json({ message: "Data not found" });
            }

            res.status(200).json({
                message: "Deleted successfully"
            });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    return {
        create,
        getAll,
        getById,
        update,
        remove
    };
};

module.exports = createController;