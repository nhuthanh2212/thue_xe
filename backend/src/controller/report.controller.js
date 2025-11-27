import * as reportService from "../service/report.service.js"

export const reportFilter = async ( req, res ) => {
    try {
    const { type, fromDate, toDate, month, year } = req.query;

    let report;
    if (type === "day") {
      report = await reportService.getDailyReport(fromDate, toDate);
    } else if (type === "month") {
      report = await reportService.getMonthlyReport(Number(year), month ? Number(month) : undefined);
    } else {
      report = await reportService.getYearlyReport(Number(year));
    }

    res.status(200).json({ success: true, data: report });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export const countCarUser = async ( req, res ) => {
  try {
    const result = await reportService.countCarUser();
    res.status(200).json({ success: true, data: result});
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}