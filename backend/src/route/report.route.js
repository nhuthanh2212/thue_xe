import express from "express"
import * as reportController from "../controller/report.controller.js";

const ReportRoute = express.Router();

ReportRoute.get("/report", reportController.reportFilter );
ReportRoute.get("/count", reportController.countCarUser );

export default ReportRoute;