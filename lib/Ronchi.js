// copyright Mel Bartels, 2011-2026
// validate https://beautifytools.com/javascript-validator.php
// image to base64 string https://codebeautify.org/image-to-base64-converter

//var MLB; // uncomment for code validator

'use strict';

MLB.ronchi = {};

MLB.ronchi.common = {
	// common constants...
	yes: 0,
	no: 1,
	inches: 0,
	mm: 1,
	// ...common constants

	// UI...
	// often used vars stored here for fastest retrieval rather than going to the html form then getting the value from the component
	// values here should match the form's default values
	startingName: '12F5 example',
	UIRonchigramSize: 600,
	matchBandsCanvasHeight: 50,
	UI_MLErrorsGraphSize: 400,
	UIMirrorDia: 12,
	UIRadiusOfCurvature: 120,
	backgroundColor: '#e8e8e8',
	backgroundBandColorRed: 255,
	backgroundBandColorGreen: 255,
	backgroundBandColorBlue: 255,
	bandColorRed: 0,
	bandColorGreen: 0,
	bandColorBlue: 0,
	// ...UI

	// ruler...
	blackColor: 'black',
	redColor: 'red',
	blueColor: 'blue',
	rulerThickness: 1,
	// ...ruler

	// rounding precisions...
	mirrorDiaPrecision: 2,
	radiusOfCurvaturePrecision: 2,
	focalRatioPrecision: 2,
	focalLengthPrecision: 2,
	dimensionDecimalPrecision: 1,
	wavesDecimalPrecision: 2,
	gratingFreqPrecisionInches: 1,
	gratingFreqPrecisionMM: 3,
	gratingROCOffsetDecimalPrecision: 3,
	gratingROCOffsetDisplayPrecision: 3,
	centralObstructionPrecision: 2,
	tapeBandDecimalPrecision: 2,
	MLToleranceDecimalPrecision: 3,
	MLToleranceAbsDecimalPrecision: 1,
	parabolicCorrectionDisplayPrecision: 2,
	zonalCorrectionDisplayPrecision: 3,
	zonalReadingDisplayPrecision: 3,
	envelopePrecision: 2,
	// ...rounding precisions

	// tape bands...
	RonchiBands: [],
	RonchiBandsRight: [],
	RonchiBandsLeft: [],
	RonchiBandsDoubledRight: [],
	RonchiBandsDoubledLeft: [],
	RonchiBandsToMatchRight: [],
	RonchiBandsToMatchLeft: [],
	nullRonchiBands: [],
	zonalBandCenters: [],
	// ...tape bands

	// zones...
	zonalErrorCount: 10,
	//array of [zone, correctionFactor], eg, [[0, 1.0], [0.1, 0.9] ... [1.0, 1.1]] as numbers where the first value is the zonal radius and the second value is the user correction factor
	userZonalCorrections: [],
	zoneIx: 0,
	correctionIx: 1,
	savedCorrections: [],
	MLTolerances: [],
	MLTolerancePeakValley: undefined,
	zonalCircularRulersNulled: [],
	zoneIdLit: 'id=zone',
	zoneWithQuoteLit: 'id="zone',
	zoneCorrectionIdLit: 'id=zoneCorrection',
	zoneCorrectionWithQuoteLit: 'id="zoneCorrection',
	MLToleranceIdLit: 'id=MLTolerance',
	MLToleranceWithQuoteLit: 'id="MLTolerance',
	ZonalReadingLowIdLit: 'id=ZonalReadingLow',
	ZonalReadingLowWithQuoteLit: 'id="ZonalReadingLow',
	ZonalReadingUserIdLit: 'id=ZonalReading',
	ZonalReadingUserWithQuoteLit: 'id="ZonalReading',
	ZonalReadingHighIdLit: 'id=ZonalReadingHigh',
	ZonalReadingHighWithQuoteLit: 'id="ZonalReadingHigh',
	goodColor: 'lightgreen',
	badColor: 'red',
	// ...zones

	// parabolic distortions...
	RGD: [],
	RGD_NoUserError: [],
	smallestZeroGratingROCOffsetForNullRonchigram: 0.000001,
	distortionResolutionFactor: 3,
	// ...parabolic distortions

	// charts...
	context: undefined,
	matchBandsContext: undefined,
	scalingFactor: undefined,
	curveTension: 0.2,
	centralObstructionNullIx: undefined,
	nulledImageBlacksAtCanvasYMidpoint: [],
	avgRonchiBandDeviationFromNearestRuler: undefined,
	absAvgRonchiBandDeviationFromNearestRuler: undefined,
	pixelArrayRight: undefined,
	pixelArrayLeft: undefined,
	fontSize: 12,
	fontLit: 'pt arial',
	opaque: 255,
	drawMLErrorsNormalizedLit: 'drawMLErrorsNormalized',
	drawMLErrorsTornadoLit: 'drawMLErrorsTornado',
	toleranceDisplayMsg: 'Tolerance envelope can only display when the bands are thinned. Turn on "Thin bands" if this is your intention.',
	noPastedImageMsg:'No pasted image.',
	noImageInClipboardMsg: 'No image found in clipboard.',
	fileIsNotAnImageMsg: 'File is not an image',
	localStorageNamesLit: 'local storage data names are:\n',
	noSavedCorrectionsMsg: 'no saved corrections to restore',
	noStrategyMsg: 'unknown drawMLErrorsGraph strategy',
	cannotChangeZonalCorrectionWhenToleranceEnvelopeMsg: 'Cannot change a zonal correction when tolerance envelope is displayed.',
	drawMLErrorsStrategy: undefined,
	graphZonesHeightToWidthRatio: 0.5,
	MLErrorsViewLit: 'MLErrorsView',
	parabCorrLit: 'ParCorr=',
	gratingROCOffsetLit: 'Offset=',
	nullLit: 'Software nulled',
	barsLit: ' bars',
	MatchingRonchiTestLit: 'MatchingRonchiTest ',
	// ...charts

	// images...
	pastedImageLit: 'pastedImage',
	rotatedImageLit: 'rotatedImage',
	exampleImages: {
	// mirrorDia, radiusOfCurvature, centralObstruction, gratingFreq, gratingROCOffset, userParabolicCorrection, invertBands, thinBands, RonchiGrid, MLToleranceEnvelope, RonchiBandsLeftRight, circularZonalRulerCount, pastedImageTransparency, pastedImageOffsetX, pastedImageOffsetY, rotateImageDeg, imageSource, showBullseyeZones, pastedImageName, drawMLErrorsStrategy,
		'defaults':          [  12,  120,   0, 100,   -0.2, 1, false, false, false, 0,    0, 4,  0.9,    0,  0, 0,             undefined,  false,        'defaults',  'drawMLErrorsTornado'],
		'eightInside':       [   8,   50, 3.1, 100, -0.118, 1, false, false, false, 0,    0, 4, 0.88,   -1,  3, 0, MLB.base64images._8i,   false,     '83F3 ex ins',  'drawMLErrorsTornado', [[0,3],[0.2,2],[0.5,1],[0.75,1],[1,1]]],
		'eightInsideThin':   [   8,   50, 3.1, 100, -0.118, 1, false,  true, false, 0,    0, 4, 0.88,   -1,  3, 0, MLB.base64images._8i,   false, '83F3 ex ins thin', 'drawMLErrorsTornado', [[0,3],[0.2,2],[0.5,1],[0.75,1],[1,1]]],
		'eightInsideDbl':    [   8,   50, 3.1, 200, -0.118, 1, false, false, false, 0,    0, 4, 0.88,   -1,  3, 0, MLB.base64images._8i,   false,  '83F3 ex ins dbl', 'drawMLErrorsTornado', [[0,3],[0.2,2],[0.5,1],[0.75,1],[1,1]]],
		'thirteenInside':    [13.1, 80.6, 3.1,  65, -0.114, 1, false, false, false, 0,  0.1, 4, 0.86,    0,  0, 0, MLB.base64images._13i,  false,      '13F3 ex ins', 'drawMLErrorsTornado', [[0,1],[0.25,0.75],[0.5,1],[0.75,1],[1,1]]],
		'thirteenOutside':   [13.1, 80.6, 3.1, 130,  0.566, 1,  true, false, false, 0, 0.05, 4, 0.86,    0,  0, 0, MLB.base64images._13o,  false,  '13F3 ex out dbl', 'drawMLErrorsTornado'],
		'thirteenGrid':      [13.1, 80.6, 3.1,  65,  -0.45, 1,  true, false,  true, 0,  0.2, 4,  0.9,    0, -5, 0, MLB.base64images._grid, false,      '13F3 ex grd', 'drawMLErrorsTornado'],
		'sixteenInside':     [16.2, 93.6,   4,  65, -0.056, 1, false, false, false, 0,    0, 4,  0.9,  0.5,  4, 0, MLB.base64images._16i,  false,    '16F2.9 ex ins', 'drawMLErrorsNormalized', [[0,1],[0.2,1.8],[0.5,0.95],[0.75,0.99],[1,1]]],
		'sixteenInsideThin': [16.2, 93.6,   4,  65, -0.056, 1, false,  true, false, 0,    0, 4,  0.9,  0.5,  4, 0, MLB.base64images._16i,  false,    '16F2.9 ex ins', 'drawMLErrorsNormalized', [[0,1],[0.2,1.8],[0.5,0.95],[0.75,0.99],[1,1]]],
		'MPinside':          [7.91, 80.6,   0, 100, -0.264, 1,  true, false, false, 0,    0, 4, 0.88,    1,  0, 0, MLB.base64images._mpi,  false,       '8F5 ex ins', 'drawMLErrorsTornado'],
		'MPinsideThin':      [7.91, 80.6,   0, 100, -0.264, 1, false,  true, false, 0,    0, 4, 0.88,    1,  0, 0, MLB.base64images._mpi,  false,       '8F5 ex ins', 'drawMLErrorsTornado'],
		'MPinsideEnv':       [7.91, 80.6,   0, 100, -0.264, 1, false,  true, false, 1,    0, 4, 0.88,    1,  0, 0, MLB.base64images._mpi,  false,       '8F5 ex ins', 'drawMLErrorsTornado']
	},
	images: {},
	drawnRonchiBandCanvas: undefined,
	storedTransparency: 0.9, // match with starting value in Ronchi.html
	RonchigramMLTolerancesHighContext: undefined,
	RonchigramMLTolerancesLowContext: undefined,
	RonchigramMLTolerancesCombinedContext: undefined,
	rotationCanvas: undefined,
	rotationContext: undefined,
	// ...images

	// controls...
	sliderROCOffsetMousedown: undefined,
	sliderRonchiBandsLeftRightMousedown: undefined,
	gratingROCOffsetChangeInches: 0.002,
	gratingROCOffsetChangeMM: 0.05,
	sliderROCOffsetMinMaxInches: 1,
	sliderROCOffsetMinMaxMM: 25,
	sliderParabolicCorrectionMousedown: undefined,
	yesLit: 'yes',
	inchesLit: 'inches',
	mmLit: 'mm',
	wavelengthLightInches: 0.000022,
	wavelengthLightMM: 0.00056,
	// ...controls

	// ...wave errors
	waveErrors: [],
	waveErrorsWhereLowestIsZero: [],
	rangeWaveError: undefined,
	sideViewFillColor: 'gray',
	// ...wave errors

	mirrorDia: () => {
		return $('[name=mirrorDia]');
	},
	radiusOfCurvature: () => {
		return $('[name=radiusOfCurvature]');
	},
	focalLength: () => {
		return $('[name=focalLength]');
	},
	focalRatio: () => {
		return $('[name=focalRatio]');
	},
	centralObstruction: () => {
		return $('[name=centralObstruction]');
	},
	gratingFreq: () => {
		return $('[name=gratingFreq]');
	},
	gratingROCOffset: () => {
		return $('[name=gratingROCOffset]');
	},
	sliderROCOffset: () => {
		return $('input[id=sliderROCOffset]');
	},
	userParabolicCorrection: () => {
		return $('[name=userParabolicCorrection]');
	},
	sliderParabolicCorrection: () => {
		return $('input[id=sliderParabolicCorrection]');
	},
	invertBands: () => {
		return $('[name=invertBands]');
	},
	thinBands: () => {
		return $('[name=thinBands]');
	},
	RonchiGrid: () => {
		return $('[name=RonchiGrid]');
	},
	RonchiBandsLeftRight: () => {
		return $('[name=RonchiBandsLeftRight]');
	},
	MLToleranceEnvelope: () => {
		return $('[name=MLToleranceEnvelope]');
	},
	wavefrontError: () => {
		return $('[name=wavefrontError]');
	},
	sliderRonchiBandsLeftRight: () => {
		return $('input[id=sliderRonchiBandsLeftRight]');
	},
	circularZonalRulerCount: () => {
		return $('[name=circularZonalRulerCount]');
	},
	RonchigramMatchDiv: () => {
		return $('[id=RonchigramMatchDiv]');
	},
	RonchigramMatchCanvas: () => {
		return $('[id=RonchigramMatchCanvas]')[0];
	},
	pastedImageRonchiCanvas: () => {
		return $('[id=RonchigramMatchCanvas]')[0];
	},
	RonchigramNullDiv: () => {
		return $('[id=RonchigramNullDiv]');
	},
	RonchigramNullCanvas: () => {
		return $('[id=RonchigramNullCanvas]')[0];
	},

	imageRotationDiv: () => {
		return $('[id=imageRotationDiv]');
	},
	imageRotationCanvas: () => {
		return $('[id=imageRotationCanvas]')[0];
	},
	RonchigramMLTolerancesDiv: () => {
		return $('[id=RonchigramMLTolerancesDiv]');
	},
	RonchigramMLTolerancesHighCanvas: () => {
		return $('[id=RonchigramMLTolerancesHighCanvas]')[0];
	},
	RonchigramMLTolerancesLowCanvas: () => {
		return $('[id=RonchigramMLTolerancesLowCanvas]')[0];
	},
	RonchigramMLTolerancesCombinedCanvas: () => {
		return $('[id=RonchigramMLTolerancesCombinedCanvas]')[0];
	},

	matchBandsDiv: () => {
		return $('[id=matchBandsDiv]');
	},
	matchBandsCanvas: () => {
		return $('[id=matchBandsCanvas]')[0];
	},
	zonalErrorsNotesDiv: () => {
		return $('[id=zonalErrorsNotesDiv]');
	},
	tapeBandsDiv: () => {
		return $('[id=tapeBandsDiv]');
	},
	matchBandsNotesDiv: () => {
		return $('[id=matchBandsNotesDiv]');
	},
	waveNotes: () => {
		return $('[id=waveNotes]');
	},
	btnIncludeParabCorr: () => {
		return $('[name=includeParabCorr]');    // note name is includeParabCorr, not btnIncludeParabCorr
	},
	includeParabCorr: function () {    // not () => because of scope issues with 'this.'
		return this.btnIncludeParabCorr()[this.yes].checked;
	},
	btnNormalizedML: () => {
		return $('input[id=btnNormalizedML]');
	},
	btnTornadoML: () => {
		return $('input[id=btnTornadoML]');
	},
	UOM: () => {
		return $('[name=UOM]');
	},
	UOMVal: function () {
		return $('[name=UOM]:checked').val();
	},
	inchesSelected: function () {    // not () => because of scope issues with 'this.'
		return this.UOM()[this.inches].checked;
	},
	mmSelected: function () {    // not () => because of scope issues with 'this.'
		return this.UOM()[this.mm].checked;
	},
	waveErrorsLabel: () => {
		return $('[id=waveErrorsLabel]');
	},
	MLErrorsLabel: () => {
		return $('[id=MLErrorsLabel]');
	},
	btnSortZonalCorrectionTableByZone: () => {
		return $('input[id=btnSortZonalCorrectionTableByZone]');
	},
	btnCopyBands: () => {
		return $('input[id=btnCopyBands]');
	},
	btnUseZonalRuler: () => {
		return $('input[id=btnUseZonalRuler]');
	},
	btnResetCorrectionFactors: () => {
		return $('input[id=btnResetCorrectionFactors]');
	},
	btnSaveCorrections: () => {
		return $('input[id=btnSaveCorrections]');
	},
	btnRestoreCorrections: () => {
		return $('input[id=btnRestoreCorrections]');
	},
	zonalCorrectionTableBody: () => {
		return $('#zonalCorrectionTableBody');
	},
	zonesSideViewID: () => {
		return $('#zonesSideView')[0];
	},
	zonesSideViewDiv: () => {
		return $('#zonesSideViewDiv');
	},
	MLErrorsViewID: () => {
		return $('#MLErrorsView')[0];
	},
	MLErrorsViewDiv: () => {
		return $('#MLErrorsViewDiv');
	},
	btnPasteExampleRonchigram8Inside: () => {
		return $('input[id=btnPasteExampleRonchigram8Inside]');
	},
	btnPasteExampleRonchigram8InsideThin: () => {
		return $('input[id=btnPasteExampleRonchigram8InsideThin]');
	},
	btnPasteExampleRonchigram8InsideDbl: () => {
		return $('input[id=btnPasteExampleRonchigram8InsideDbl]');
	},
	btnPasteExampleRonchigram13Inside: () => {
		return $('input[id=btnPasteExampleRonchigram13Inside]');
	},
	btnPasteExampleRonchigram13Outside: () => {
		return $('input[id=btnPasteExampleRonchigram13Outside]');
	},
	btnPasteExampleRonchigram16Inside: () => {
		return $('input[id=btnPasteExampleRonchigram16Inside]');
	},
	btnPasteExampleRonchigram16InsideThin: () => {
		return $('input[id=btnPasteExampleRonchigram16InsideThin]');
	},
	btnPasteExampleRonchigramGrid: () => {
		return $('input[id=btnPasteExampleRonchigramGrid]');
	},
	btnPasteExampleRonchigramMPinside: () => {
		return $('input[id=btnPasteExampleRonchigramMPinside]');
	},
	btnPasteExampleRonchigramMPinsideThin: () => {
		return $('input[id=btnPasteExampleRonchigramMPinsideThin]');
	},
	btnPasteExampleRonchigramMPinsideEnv: () => {
		return $('input[id=btnPasteExampleRonchigramMPinsideEnv]');
	},
	btnResetCalculator: () => {
		return $('input[id=btnResetCalculator]');
	},
	pastedImageActive: () => {
		return $('[name=pastedImageActive]');
	},
	pastedImageActiveIsChecked: function () {    // not () => because of scope issues with 'this.'
		return this.pastedImageActive()[this.yes].checked;
	},
	pastedImageTransparency: () => {
		return $('[id=pastedImageTransparency]');
	},
	pastedImageOffsetX: () => {
		return $('[id=pastedImageOffsetX]');
	},
	pastedImageOffsetY: () => {
		return $('[id=pastedImageOffsetY]');
	},
	rotateImageDeg: () => {
		return $('[id=rotateImageDeg]');
	},
	pastedImageName: () => {
		return $('[id=pastedImageName]');
	},
	showBullseyeZones: () => {
		return $('input[name=showBullseyeZones]');
	},
	btnBestRoCOffset: () => {
		return $('input[id=btnBestRoCOffset]');
	},
	btnPutData: () => {
		return $('input[id=btnPutData]');
	},
	dataName: () => {
		return $('[name=dataName]');
	},
	btnGetData: () => {
		return $('input[id=btnGetData]');
	},
	btnShowDataNames: () => {
		return $('input[id=btnShowDataNames]');
	},
	btnDeleteData: () => {
		return $('input[id=btnDeleteData]');
	}
};

// needed for M-L
MLB.ronchi.getWavelengthLight = () => {
	var common = MLB.ronchi.common;

	if (common.UOM()[common.inches].checked) {
		return common.wavelengthLightInches;
	}
	return common.wavelengthLightMM;
};

MLB.ronchi.adjustPixelArraysForInvertBandsAndGridOptions = (pixelArrayRight, pixelArrayLeft) => {
	var common = MLB.ronchi.common,
		invertBands = common.invertBands()[common.yes].checked,
		RonchiGrid = common.RonchiGrid()[common.yes].checked,
		RonchiBandsLeftRight = common.RonchiBandsLeftRight().val(),
		pixelArrayGrid,
		x,
		y,
		xyLength = pixelArrayRight.length,
		xyLengthSquared = xyLength * xyLength;

	if (!invertBands && !RonchiGrid) {
		return;
	}

	for (x = 0; x < xyLength; x++) {
		for (y = 0; y < xyLength; y++) {
			if (x * x + y * y < xyLengthSquared) {
				if (invertBands) {
					pixelArrayRight[x][y] = pixelArrayRight[x][y] === 0 ? 1 : 0;
					if (RonchiBandsLeftRight !== 0 && pixelArrayLeft) {
						pixelArrayLeft[x][y] = pixelArrayLeft[x][y] === 0 ? 1 : 0;
					}
				}
			}
		}
	}

	// create two-tone grid by adding in the 90 deg rotated image;
	// create the 90 deg rotated image by swapping x,y
	if (RonchiGrid) {
		pixelArrayGrid = [...Array(xyLength)].map(_ => Array(xyLength).fill(0));

		for (x = 0; x < xyLength; x++) {
			for (y = 0; y < xyLength; y++) {
				if (x * x + y * y < xyLengthSquared) {
					pixelArrayGrid[x][y] = pixelArrayRight[y][x];
				}
			}
		}
		for (x = 0; x < xyLength; x++) {
			for (y = 0; y < xyLength; y++) {
				if (x * x + y * y < xyLengthSquared) {
					pixelArrayRight[x][y] += pixelArrayGrid[x][y];
				}
			}
		}
	}
};

MLB.ronchi.adjustColorForGrid = color => {
	return (255 - color) / 2;
};

MLB.ronchi.setImagePixelsRightSide = (imageData, circleCenter, x, y, red, green, blue, opaque) => {
	var setPixel = MLB.sharedLib.setPixel;

	// lower right
	setPixel(imageData, circleCenter.x + x, circleCenter.y + y, red, green, blue, opaque);
	// upper right
	setPixel(imageData, circleCenter.x + x, circleCenter.y - y, red, green, blue, opaque);
};

MLB.ronchi.setImagePixelsLeftSide = (imageData, circleCenter, x, y, red, green, blue, opaque) => {
	var setPixel = MLB.sharedLib.setPixel;

	// lower left
	setPixel(imageData, circleCenter.x - x, circleCenter.y + y, red, green, blue, opaque);
	// upper left
	setPixel(imageData, circleCenter.x - x, circleCenter.y - y, red, green, blue, opaque);
};

MLB.ronchi.setImagePixels = (imageData, circleCenter, RonchiBandsLeftRight, pixelArrayRight, pixelArrayLeft) => {
	var common = MLB.ronchi.common,
		setImagePixelsRightSide = MLB.ronchi.setImagePixelsRightSide,
		setImagePixelsLeftSide = MLB.ronchi.setImagePixelsLeftSide,
		RonchiGrid = common.RonchiGrid()[common.yes].checked,
		red = common.bandColorRed,
		green = common.bandColorGreen,
		blue = common.bandColorBlue,
		// only need to adjust grid color, not pixel color or pixel background color
		adjustColorForGrid = MLB.ronchi.adjustColorForGrid,
		gridRed = adjustColorForGrid(red),
		gridGreen = adjustColorForGrid(green),
		gridBlue = adjustColorForGrid(blue),
		opaque = common.opaque,
		x,
		y,
		xyLength;

	xyLength = pixelArrayRight.length;
	for (x = 0; x < xyLength; x++) {
		for (y = 0; y < xyLength; y++) {

			// grid array is two-tone
			if (RonchiGrid) {
				if (pixelArrayRight[x][y] === 2) {
					setImagePixelsRightSide(imageData, circleCenter, x, y, red, green, blue, opaque);
					setImagePixelsLeftSide(imageData, circleCenter, x, y, red, green, blue, opaque);
				} else if (pixelArrayRight[x][y] === 1) {
					setImagePixelsRightSide(imageData, circleCenter, x, y, gridRed, gridGreen, gridBlue, opaque);
					setImagePixelsLeftSide(imageData, circleCenter, x, y, gridRed, gridGreen, gridBlue, opaque);
				}

			// not grid
			} else {
				if (pixelArrayRight[x][y] > 0) {
					setImagePixelsRightSide(imageData, circleCenter, x, y, red, green, blue, opaque);
				}
				if (pixelArrayLeft[x][y] > 0) {
					setImagePixelsLeftSide(imageData, circleCenter, x, y, red, green, blue, opaque);
				}
			}
		}
	}
};

// from algorithm in Sky and Telescope magazine (Apr '91): trace light rays through grating
// includes left right Ronchi band transitions since these use userCorrectionFactors
MLB.ronchi.calcRonchiBands = (gratingFreq, gratingROCOffset, scalingFactor, userParabolicCorrection, RonchiBandsLeftRight, userZonalCorrections) => {
	var common = MLB.ronchi.common,
		int = MLB.sharedLib.int,
		getInterpolatedCorrection = MLB.ronchi.getInterpolatedCorrection,
		mirrorDia = common.UIMirrorDia,
		mirrorRadius = mirrorDia / 2,
		scaledMirrorRadius,
		scaledMirrorRadiusSquared,
		radiusOfCurvature = common.UIRadiusOfCurvature,
		scaledRadiusOfCurvature,
		scaledGratingROCOffset,
		scaledLineWidth,
		scaledMirrorZoneSquared,
		scaledMirrorZone,
		pixelArrayRight,
		pixelArrayLeft,
		x,
		y,
		ySquared,
		userErrorCorrectionFactor,
		zonalRoC,
		gratingToZonalRoC,
		xAtGrating,
		xGratingLineNumberDoubled,
		intXGratingLineNumberDoubledRight,
		intXGratingLineNumberDoubledLeft,
		bandRight,
		bandLeft;

	scaledMirrorRadius = int(mirrorRadius * scalingFactor);
	scaledMirrorRadiusSquared = scaledMirrorRadius * scaledMirrorRadius;
	scaledRadiusOfCurvature = radiusOfCurvature * scalingFactor;
	scaledGratingROCOffset = gratingROCOffset * scalingFactor;
	scaledLineWidth = scalingFactor / (2 * gratingFreq);

	pixelArrayRight = [...Array(scaledMirrorRadius)].map(_ => Array(scaledMirrorRadius).fill(0));
	pixelArrayLeft = [...Array(scaledMirrorRadius)].map(_ => Array(scaledMirrorRadius).fill(0));

	//x, y are ray's coordinates on mirror's face;
	for (y = 0; y < scaledMirrorRadius; y++) {
		ySquared = y * y;
		for (x = 0; x < scaledMirrorRadius; x++) {
			scaledMirrorZoneSquared = ySquared + x * x;
			if (scaledMirrorZoneSquared > scaledMirrorRadiusSquared) {
				break; // done with 'x' for loop
			}
			scaledMirrorZone = Math.sqrt(scaledMirrorZoneSquared);
			userErrorCorrectionFactor = getInterpolatedCorrection(userZonalCorrections, scaledMirrorZone / scaledMirrorRadius);
			// for spherical mirror, zonalRoC=RoC; for full parabolic mirror w/ no zonal error, zonalRoC=RoC + mirrorZone/RoC;
			// amount RoC is pushed back = mirrorZone/RoC = 0 @ mirror center, parabolic sagitta*2 @ mirror edge, 1/4th that at the 50% zone
			// userParabolicCorrection is set by the user, eg, 0.5 for half corrected; userErrorCorrectionFactor is set by the user in the zonal error table, eg, 0.9 or 1.1
			zonalRoC = scaledRadiusOfCurvature + scaledMirrorZoneSquared / scaledRadiusOfCurvature * userParabolicCorrection * userErrorCorrectionFactor;
			// offset*2 for light source that moves with Ronchi grating
			gratingToZonalRoC = scaledRadiusOfCurvature + scaledGratingROCOffset * 2 - zonalRoC;
			// xAtGrating = projection of ray at scaledMirrorRadius onto grating displaced from RC by gratingROCOffset;
			// use similar triangles to calculate x position of ray where it passes through the grating; works regardless if grating is in front or behind
			xAtGrating = Math.abs(gratingToZonalRoC * x / zonalRoC);
			// test for ray blockage by grating; scaledLineWidth is half the grating frequency to create odd and even numbers because one solid and one transparent line = one grating line overall
			xGratingLineNumberDoubled = xAtGrating / scaledLineWidth;
			// we have a pixel at location x,y and we have a number of ronchi bands across the mirror's face; does the pixel sit on a band or between bands?
			// if modulus intXGratingLineNumberDoubled is true, then ray passes through grating
			// if ray makes it through, then mark Ronchi band for display; one can argue that a dark Ronchi band should appear if the ray does not make it through, but this convention is consistent with other software
			// RonchiBandsLeftRight shift the grating left/right
			// righthand side...
			intXGratingLineNumberDoubledRight = int(xGratingLineNumberDoubled + 0.5 - RonchiBandsLeftRight);
			bandRight = intXGratingLineNumberDoubledRight % 2 === 0;
			if (bandRight) {
				pixelArrayRight[x][y] = 1;
			}
			// lefthand side inverts the RonchiBandsLeftRight value...
			intXGratingLineNumberDoubledLeft = int(xGratingLineNumberDoubled + 0.5 + RonchiBandsLeftRight);
			bandLeft = intXGratingLineNumberDoubledLeft % 2 === 0;
			if (bandLeft) {
				pixelArrayLeft[x][y] = 1;
			}
		}
	}
	return [pixelArrayRight, pixelArrayLeft];
};

MLB.ronchi.calcRonchiBandTransitions = (gratingFreq, gratingROCOffset, scalingFactor, userParabolicCorrection, RonchiBandsLeftRight) => {
	var common = MLB.ronchi.common,
		int = MLB.sharedLib.int,
		getInterpolatedCorrection = MLB.ronchi.getInterpolatedCorrection,
		mirrorDia = common.UIMirrorDia,
		mirrorRadius = mirrorDia / 2,
		scaledMirrorRadius,
		scaledMirrorRadiusSquared,
		radiusOfCurvature = common.UIRadiusOfCurvature,
		scaledRadiusOfCurvature,
		scaledGratingROCOffset,
		scaledLineWidth,
		scaledMirrorZoneSquared,
		scaledMirrorZone,
		x,
		y,
		ySquared,
		userErrorCorrectionFactor,
		zonalRoC,
		gratingToZonalRoC,
		xAtGrating,
		xGratingLineNumberDoubled,
		intXGratingLineNumberDoubledRight,
		intXGratingLineNumberDoubledLeft,
		bandRight,
		bandLeft,
		lastBandRight,
		lastBandLeft,
		RonchiBandTransitionsRight = [],
		RonchiBandTransitionsLeft = [];

	scaledMirrorRadius = int(mirrorRadius * scalingFactor);
	scaledMirrorRadiusSquared = scaledMirrorRadius * scaledMirrorRadius;
	scaledRadiusOfCurvature = radiusOfCurvature * scalingFactor;
	scaledGratingROCOffset = gratingROCOffset * scalingFactor;
	scaledLineWidth = scalingFactor / (2 * gratingFreq);

	//x, y are ray's coordinates on mirror's face;
	for (y = 0; y < scaledMirrorRadius; y++) {
		ySquared = y * y;
		for (x = 0; x < scaledMirrorRadius; x++) {
			scaledMirrorZoneSquared = ySquared + x * x;
			if (scaledMirrorZoneSquared > scaledMirrorRadiusSquared) {
				break; // done with 'x' for loop
			}
			scaledMirrorZone = Math.sqrt(scaledMirrorZoneSquared);
			userErrorCorrectionFactor = getInterpolatedCorrection(common.userZonalCorrections, scaledMirrorZone / scaledMirrorRadius);
			// for spherical mirror, zonalRoC=RoC; for full parabolic mirror w/ no zonal error, zonalRoC=RoC + mirrorZone/RoC;
			// amount RoC is pushed back = mirrorZone/RoC = 0 @ mirror center, parabolic sagitta*2 @ mirror edge, 1/4th that at the 50% zone
			// userParabolicCorrection is set by the user, eg, 0.5 for half corrected; userErrorCorrectionFactor is set by the user in the zonal error table, eg, 0.9 or 1.1
			zonalRoC = scaledRadiusOfCurvature + scaledMirrorZoneSquared / scaledRadiusOfCurvature * userParabolicCorrection * userErrorCorrectionFactor;
			// offset*2 for light source that moves with Ronchi grating
			gratingToZonalRoC = scaledRadiusOfCurvature + scaledGratingROCOffset * 2 - zonalRoC;
			// xAtGrating = projection of ray at scaledMirrorRadius onto grating displaced from RC by gratingROCOffset;
			// use similar triangles to calculate x position of ray where it passes through the grating; works regardless if grating is in front or behind
			xAtGrating = Math.abs(gratingToZonalRoC * x / zonalRoC);
			// test for ray blockage by grating; scaledLineWidth is half the grating frequency to create odd and even numbers because one solid and one transparent line = one grating line overall
			xGratingLineNumberDoubled = xAtGrating / scaledLineWidth;
			// we have a pixel at location x,y and we have a number of ronchi bands across the mirror's face; does the pixel sit on a band or between bands?
			// if modulus intXGratingLineNumberDoubled is true, then ray passes through grating
			// if ray makes it through, then mark Ronchi band for display; one can argue that a dark Ronchi band should appear if the ray does not make it through, but this convention is consistent with other software
			// RonchiBandsLeftRight shift the grating left/right
			// righthand side...
			intXGratingLineNumberDoubledRight = int(xGratingLineNumberDoubled + 0.5 - RonchiBandsLeftRight);
			bandRight = intXGratingLineNumberDoubledRight % 2 === 0;
			// record band transition across mirror's middle
			if (y === 0 && bandRight !== lastBandRight) {
				lastBandRight = bandRight;
				RonchiBandTransitionsRight.push(x / scalingFactor);
			}
			// lefthand side inverts the RonchiBandsLeftRight value...
			intXGratingLineNumberDoubledLeft = int(xGratingLineNumberDoubled + 0.5 + RonchiBandsLeftRight);
			bandLeft = intXGratingLineNumberDoubledLeft % 2 === 0;
			// record band transition across mirror's middle
			if (y === 0 && bandLeft !== lastBandLeft) {
				lastBandLeft = bandLeft;
				RonchiBandTransitionsLeft.push(x / scalingFactor);
			}
		}
	}
	return [RonchiBandTransitionsRight, RonchiBandTransitionsLeft];
};

MLB.ronchi.calcRonchiBandTransitions_NoUserCorrectionFactors_NoRonchiBandsLeftRight = (gratingFreq, gratingROCOffset, scalingFactor, userParabolicCorrection) => {
	var common = MLB.ronchi.common,
		mirrorDia = common.UIMirrorDia,
		mirrorRadius = mirrorDia / 2,
		scaledMirrorRadius,
		scaledMirrorRadiusSquared,
		radiusOfCurvature = common.UIRadiusOfCurvature,
		scaledRadiusOfCurvature,
		scaledGratingROCOffset,
		scaledLineWidth,
		scaledMirrorZoneSquared,
		scaledMirrorZone,
		x,
		zonalRoC,
		gratingToZonalRoC,
		xAtGrating,
		xGratingLineNumberDoubled,
		intXGratingLineNumberDoubled,
		band,
		lastBand,
		RonchiBandTransitions = [],
		int = MLB.sharedLib.int;

	scaledMirrorRadius = int(mirrorRadius * scalingFactor);
	scaledMirrorRadiusSquared = scaledMirrorRadius * scaledMirrorRadius;
	scaledRadiusOfCurvature = radiusOfCurvature * scalingFactor;
	scaledGratingROCOffset = gratingROCOffset * scalingFactor;
	scaledLineWidth = scalingFactor / (2 * gratingFreq);

	// calculate band transitions without userErrorCorrectionFactor; this so that the Ronchi bands and the software nulled graph are not distorted by user entered zonal correction factors
	//x, y are ray's coordinates on mirror's face;
	// for Ronchi tape bands, set y to 0 and use only x
	for (x = 0; x < scaledMirrorRadius; x++) {
		scaledMirrorZoneSquared = x * x;
		if (scaledMirrorZoneSquared > scaledMirrorRadiusSquared) {
			break; // done with 'x' for loop
		}
		scaledMirrorZone = Math.sqrt(scaledMirrorZoneSquared);
		zonalRoC = scaledRadiusOfCurvature + scaledMirrorZoneSquared / scaledRadiusOfCurvature * userParabolicCorrection;
		gratingToZonalRoC = scaledRadiusOfCurvature + scaledGratingROCOffset * 2 - zonalRoC;
		xAtGrating = Math.abs(gratingToZonalRoC * x / zonalRoC);
		xGratingLineNumberDoubled = xAtGrating / scaledLineWidth;

		// build array of transitions that will later be used to calculate Ronchi band centers...
		// build transitions that are not shifted
		intXGratingLineNumberDoubled = int(xGratingLineNumberDoubled + 0.5);
		band = intXGratingLineNumberDoubled % 2 === 0;
		if (band !== lastBand) {
			lastBand = band;
			RonchiBandTransitions.push(x / scalingFactor);
		}
	}
	return RonchiBandTransitions;
};

/*
no unit test so compare using UI with defaults of aperture = 12, focal ratio = 5, lpi grating = 100, grating offset =-0.2
keep in mind that by convention, a ray that makes it through the grating is colored black for display
note that RonchiBandTransitions exclude user entered zonal correction factors

RonchiBandTransitions are: 0, 0.744, 2.088, 3.12, 3.9840000000000004, 4.680000000000001, 5.256, 5.784000000000001
Ronchi Tape Band values: 0, 2.6, 4.33, 5.52
and for inverted bands: 1.42, 3.55, 4.97, 5.89

scaling up the Ronchigram size makes computed values more accurate (catches the edge of the grating lines with more resolution)
doubling the grating freq adjusts the fatter bands very slightly, eg, from 2.60 to 2.63

invertBands = no
0: center
1: right hand edge of center band
2: left hand edge of next band (the first band to calculate)
3: right hand edge of current band
...
invertBands = yes
0: center
1: left hand edge of 1st band to calculate
2: right hand edge of current band
...
*/
MLB.ronchi.createTapeBandsFromRonchiBandTransitions = (mirrorRadius, RonchiBandTransitions) => {
	var common = MLB.ronchi.common,
		roundToDecimal = MLB.sharedLib.roundToDecimal,
		invertBands = common.invertBands()[common.yes].checked,
		tapeBandDecimalPrecision = common.tapeBandDecimalPrecision,
		RonchiBandTransitionsLength = RonchiBandTransitions.length,
		transitionA,
		transitionB,
		ix,
		ixB,
		bandMarks = [];

	if (invertBands) {
		ix = 1;
	} else {
		ix = 2;
		bandMarks.push(0);
	}
	for ( ; ix < RonchiBandTransitionsLength; ix += 2) {
		transitionA = RonchiBandTransitions[ix];
		ixB = ix + 1;
		if (ixB < RonchiBandTransitionsLength) {
			transitionB = RonchiBandTransitions[ixB];
		} else { // finish out last Ronchi band using the mirror's edge
			transitionB = mirrorRadius;
		}
		bandMarks.push(roundToDecimal((transitionA + transitionB ) / 2, tapeBandDecimalPrecision));
	}
	return bandMarks;
};

MLB.ronchi.drawRonchigramOnCanvas = (canvas, userParabolicCorrection) => {
	var common = MLB.ronchi.common,
		mirrorDia = common.UIMirrorDia,
		gratingFreq = +common.gratingFreq().val(),
		gratingROCOffset = +common.gratingROCOffset().val(),
		RonchigramSize = common.UIRonchigramSize,
		RonchiBandsLeftRight = +common.RonchiBandsLeftRight().val(),
		setImageDataToBackgroundBandColor = MLB.ronchi.setImageDataToBackgroundBandColor,
		point = MLB.sharedLib.point,
		scalingFactor,
		ronchiCenter,
		context,
		imageData,
		mirrorRadius,
		scaledMirrorRadius,
		calcRonchiBands = MLB.ronchi.calcRonchiBands,
		calcRonchiBandTransitions = MLB.ronchi.calcRonchiBandTransitions,
		calcRonchiBandTransitions_NoUserCorrectionFactors_NoRonchiBandsLeftRight = MLB.ronchi.calcRonchiBandTransitions_NoUserCorrectionFactors_NoRonchiBandsLeftRight,
		createTapeBandsFromRonchiBandTransitions = MLB.ronchi.createTapeBandsFromRonchiBandTransitions,
		adjustPixelArraysForInvertBandsAndGridOptions = MLB.ronchi.adjustPixelArraysForInvertBandsAndGridOptions,
		setImagePixels = MLB.ronchi.setImagePixels,
		cloneCanvas = MLB.sharedLib.cloneCanvas,
		RonchiBandTransitions,
		//RonchiBandTransitionsRight,
		//RonchiBandTransitionsLeft,
		RonchiBandTransitionsRightDoubled,
		RonchiBandTransitionsLeftDoubled;

	context = canvas.getContext("2d", {willReadFrequently: true});

	scalingFactor = RonchigramSize / mirrorDia;
	mirrorRadius = mirrorDia / 2;
	scaledMirrorRadius = mirrorRadius * scalingFactor;
	ronchiCenter = point(RonchigramSize / 2, RonchigramSize / 2);

	// create a new pixel array
	imageData = context.createImageData(RonchigramSize, RonchigramSize);
	setImageDataToBackgroundBandColor(imageData, RonchigramSize, RonchigramSize);
	[common.pixelArrayRight, common.pixelArrayLeft] = calcRonchiBands(gratingFreq, gratingROCOffset, scalingFactor, userParabolicCorrection, RonchiBandsLeftRight, common.userZonalCorrections);

	// for software nulled rulers
	RonchiBandTransitions = calcRonchiBandTransitions_NoUserCorrectionFactors_NoRonchiBandsLeftRight(gratingFreq, gratingROCOffset, scalingFactor, userParabolicCorrection);
	common.RonchiBands = createTapeBandsFromRonchiBandTransitions(mirrorRadius, RonchiBandTransitions);

	// for rulers that take into account RonchiBandsLeftRight and userErrorCorrectionFactor
	// [RonchiBandTransitionsRight, RonchiBandTransitionsLeft] = calcRonchiBandTransitions(gratingFreq, gratingROCOffset, scalingFactor, userParabolicCorrection, RonchiBandsLeftRight);
	//common.RonchiBandsRight = createTapeBandsFromRonchiBandTransitions(mirrorRadius, RonchiBandTransitionsRight);
	//common.RonchiBandsLeft = createTapeBandsFromRonchiBandTransitions(mirrorRadius, RonchiBandTransitionsLeft);
	//common.RonchiBandsToMatchRight = common.RonchiBandsRight;
	//common.RonchiBandsToMatchLeft = common.RonchiBandsLeft;

	// as above but doubled; these are using by Ronchi Tape Band Matchup (doubled so as to take advantage of the light bands as well as the dark bands)
	[RonchiBandTransitionsRightDoubled, RonchiBandTransitionsLeftDoubled] = calcRonchiBandTransitions(gratingFreq * 2, gratingROCOffset, scalingFactor, userParabolicCorrection, RonchiBandsLeftRight);
	common.RonchiBandsDoubledRight = createTapeBandsFromRonchiBandTransitions(mirrorRadius, RonchiBandTransitionsRightDoubled);
	common.RonchiBandsDoubledLeft = createTapeBandsFromRonchiBandTransitions(mirrorRadius, RonchiBandTransitionsLeftDoubled);
	common.RonchiBandsToMatchRight = common.RonchiBandsDoubledRight;
	common.RonchiBandsToMatchLeft = common.RonchiBandsDoubledLeft;

	adjustPixelArraysForInvertBandsAndGridOptions(common.pixelArrayRight, common.pixelArrayLeft);
	setImagePixels(imageData, ronchiCenter, RonchiBandsLeftRight, common.pixelArrayRight, common.pixelArrayLeft);

	// copy the image data back onto the canvas
	context.putImageData(imageData, 0, 0);
	// save the image by cloning the canvas; saved image used in computeAndDrawThinnedBands()
	common.drawnRonchiBandCanvas = cloneCanvas(canvas);
	common.context = context;
	common.scalingFactor = scalingFactor;
};

MLB.ronchi.drawPostRonchigramInformation = () => {
	var common = MLB.ronchi.common,
		RonchigramSize = common.UIRonchigramSize,
		drawRulers = MLB.ronchi.drawRulers,
		noteParabolicCorrection = MLB.ronchi.noteParabolicCorrection,
		writeGratingROCOffset = MLB.ronchi.writeGratingROCOffset,
		gratingFreq = +common.gratingFreq().val(),
		returnConcatenatedMirrorDiaFocalRatio = MLB.ronchi.returnConcatenatedMirrorDiaFocalRatio,
		point = MLB.sharedLib.point,
		drawCircle = MLB.sharedLib.drawCircle,
		fillCircle = MLB.sharedLib.fillCircle,
		mirrorDia = common.UIMirrorDia,
		centralObstruction = +common.centralObstruction().val(),
		pastedImageName = common.pastedImageName().val(),
		imageIsAvailable = MLB.ronchi.imageIsAvailable,
		ronchiCenter = point(RonchigramSize / 2, RonchigramSize / 2),
		scalingFactor = common.scalingFactor,
		mirrorRadius = mirrorDia / 2,
		scaledMirrorRadius = mirrorRadius * scalingFactor,
		uom,
		context = common.context;

	// draw the circle that outlines mirror's aperture in the Ronchigram
	drawCircle(context, ronchiCenter, scaledMirrorRadius, 1, common.blackColor);
	// fill in any central obstruction
	fillCircle(context, ronchiCenter, scalingFactor * centralObstruction / 2, common.blackColor);
	// draw circular rulers if any
	drawRulers(context, ronchiCenter, mirrorRadius, scalingFactor);
	// write parabolic correction which also sets the fillStyle and font
	noteParabolicCorrection(context, RonchigramSize);
	// write grating offset
	writeGratingROCOffset(context, RonchigramSize);
	// add mirror size + FR
	context.fillText(returnConcatenatedMirrorDiaFocalRatio(), 2, common.fontSize);
	// write grating frequency
	context.fillText(gratingFreq + common.barsLit, 2, common.fontSize * 2.25);
	// write UOM
	if (common.inchesSelected()) {
		uom = common.inchesLit;
	} else {
		uom = common.mmLit;
	}
	context.fillText(uom, 5, common.fontSize * 3.5);
	// write name
	context.fillText(pastedImageName, RonchigramSize / 2 * 1.5, RonchigramSize - common.fontSize);
	// write if image is pasted and match to rulers
	if (common.pastedImageActiveIsChecked() && imageIsAvailable()) {
		context.fillText(common.pastedImageLit, 0, RonchigramSize - common.fontSize);
	}
};

MLB.ronchi.noteParabolicCorrection = (context, RonchigramSize) => {
	var common = MLB.ronchi.common,
		roundToDecimal = MLB.sharedLib.roundToDecimal,
		parabCorr = +common.userParabolicCorrection().val(),
		txt;

	context.fillStyle = common.redColor;
	context.font = common.fontSize + common.fontLit;
	txt = common.parabCorrLit + roundToDecimal(parabCorr, common.parabolicCorrectionDisplayPrecision);
	context.fillText(txt, RonchigramSize - 100, common.fontSize);
};

MLB.ronchi.writeGratingROCOffset = (context, RonchigramSize) => {
	var common = MLB.ronchi.common,
		roundToDecimal = MLB.sharedLib.roundToDecimal,
		gratingROCOffset = +common.gratingROCOffset().val(),
		MLToleranceEnvelope = +common.MLToleranceEnvelope().val(),
		txt;

	context.fillStyle = common.redColor;
	context.font = common.fontSize + common.fontLit;
	txt = common.gratingROCOffsetLit + roundToDecimal(gratingROCOffset, common.gratingROCOffsetDisplayPrecision);
	context.fillText(txt, RonchigramSize - 100, common.fontSize * 2.25);
	if (MLToleranceEnvelope !== 0) {
		txt = 'ML env.=' + MLToleranceEnvelope;
		context.fillText(txt, RonchigramSize - 100, common.fontSize * 3.5);
		txt = 'w.f. env.=' + roundToDecimal(MLToleranceEnvelope / 7, 2);
		context.fillText(txt, RonchigramSize - 100, common.fontSize * 4.75);
	}
};

MLB.ronchi.adjustRulerThickness = (ix, circularZonalRulerCount) => {
	var common = MLB.ronchi.common,
		rulerThickness = common.rulerThickness;

	// thicken the circle at the mid-point
	return rulerThickness + (ix % (circularZonalRulerCount / 2) === 0 ? 1 : 0);
};

MLB.ronchi.drawRulers = (context, RonchiCenter, mirrorRadius, scalingFactor) => {
	var common = MLB.ronchi.common,
		drawCircle = MLB.sharedLib.drawCircle,
		circularZonalRulerCount = common.circularZonalRulerCount().val(),
		adjustRulerThickness = MLB.ronchi.adjustRulerThickness,
		ix,
		scaledMirrorRadius = mirrorRadius * scalingFactor;

	for (ix = 1; ix < circularZonalRulerCount; ix++) {
		drawCircle(context,
				RonchiCenter,
				scaledMirrorRadius * ix / circularZonalRulerCount,
				adjustRulerThickness(ix, circularZonalRulerCount),
				common.redColor);
	}
};

MLB.ronchi.loadPastedImageIntoCanvas = (canvas, image) => {
	var common = MLB.ronchi.common,
		loadPastedImageIntoTapeBandMatchCanvas = MLB.ronchi.loadPastedImageIntoTapeBandMatchCanvas,
		context = canvas.getContext("2d", {willReadFrequently: true});

	context.globalAlpha = +common.pastedImageTransparency().val();
	context.drawImage(image, +common.pastedImageOffsetX().val(), +common.pastedImageOffsetY().val(), common.UIRonchigramSize, common.UIRonchigramSize);

	loadPastedImageIntoTapeBandMatchCanvas();
};

MLB.ronchi.loadPastedImageIntoTapeBandMatchCanvas = () => {
	var common = MLB.ronchi.common,
		roundToDecimal = MLB.sharedLib.roundToDecimal,
		invertBands = common.invertBands()[common.yes].checked,
		offsetX = +common.pastedImageOffsetX().val(),
		drawRonchiBandsOntoMatchBandsCanvas = MLB.ronchi.drawRonchiBandsOntoMatchBandsCanvas,
		findAndDrawRonchiBandCenters = MLB.ronchi.findAndDrawRonchiBandCenters,
		compareActualToPredictedRonchiBands = MLB.ronchi.compareActualToPredictedRonchiBands,
		canvasWidth = common.UIRonchigramSize,    // to alter the canvas size, change this value to something other than common.UIRonchigramSize
		fillRect = MLB.sharedLib.fillRect,
		rect = MLB.sharedLib.rect,
		pastedImage = common.images[common.rotatedImageLit],
		canvasHeight = common.matchBandsCanvasHeight,
		startY = (pastedImage.naturalHeight - canvasHeight) / 2,
		matchBandsContext,
		rulerCount;

	// ok, text and image will appear directly below the main RG image
	common.matchBandsDiv().html("<center><b>Ronchi Tape Band Matchup</b></center><br>"
			+ "<center><canvas id='matchBandsCanvas" + "' width='" + canvasWidth + "' height='" + canvasHeight + "'></canvas></center>");

	matchBandsContext = common.matchBandsCanvas().getContext("2d", {willReadFrequently: true});
	fillRect(matchBandsContext, "white", rect(0, 0, canvasWidth, canvasHeight));

	// this will fit the pasted image into the upper hanf of the matchBandsCanvas, leaving the bottom half for the Ronchi band rulers
	matchBandsContext.drawImage(pastedImage, 0, startY, pastedImage.naturalWidth, canvasHeight, offsetX, 0, canvasWidth, canvasHeight / 2);
	common.matchBandsContext = matchBandsContext;

	drawRonchiBandsOntoMatchBandsCanvas(canvasWidth);
	findAndDrawRonchiBandCenters(canvasWidth);

	var {avgDeviation, bandCount} = compareActualToPredictedRonchiBands();
	// take into account any shared central band
	rulerCount = common.RonchiBandsToMatchRight.length + common.RonchiBandsToMatchLeft.length - (invertBands? 0: 1);

	common.matchBandsDiv().append('<br><center>Average '
			+ bandCount
			+ '/'
			+ rulerCount
			+ ' bands deviation = '
			+ roundToDecimal(avgDeviation * 100, common.tapeBandDecimalPrecision)
			+ '% of mirror dia.</center>');
};

MLB.ronchi.drawRonchiBandsOntoMatchBandsCanvas = (width) => {
	var common = MLB.ronchi.common,
		canvasHeight = common.matchBandsCanvasHeight,
		matchBandsContext = common.matchBandsContext,
		mirrorDia = common.mirrorDia().val(),
		drawLine = MLB.sharedLib.drawLine,
		point = MLB.sharedLib.point,
		midWidth = width / 2,
		horizScale = width / mirrorDia;

	// ronchi tape bands marks need to be adjusted for RG sliding left/right
	common.RonchiBandsToMatchRight.forEach(b => {
		var x = +b * horizScale + midWidth;
		drawLine(matchBandsContext, common.redColor, common.rulerThickness, point(x, canvasHeight / 2), point(x, canvasHeight));
	});
	common.RonchiBandsToMatchLeft.forEach(b => {
		var x = -b * horizScale + midWidth;
		drawLine(matchBandsContext, common.redColor, common.rulerThickness, point(x, canvasHeight / 2), point(x, canvasHeight));
	});
};

// find Ronchi band centers, overlay vertical lines
MLB.ronchi.findAndDrawRonchiBandCenters = (width) => {
	const common = MLB.ronchi.common;
	const locateRonchiBandCenters = MLB.ronchi.locateRonchiBandCenters;
	const halfWidth = width / 2;
	const context = common.matchBandsCanvas().getContext("2d", {willReadFrequently: true});
	const height = common.matchBandsCanvasHeight;
	const imageData = context.getImageData(0, 0, width, height).data;    // must specify these four parms even though we're getting all the imageData
	const centers = locateRonchiBandCenters(imageData, width, height);

	// draw vertical lines at each center
	context.strokeStyle = common.blueColor;
	context.lineWidth = common.rulerThickness;

	centers.forEach(x => {
		context.beginPath();
		context.moveTo(x, 0);
		context.lineTo(x, height);
		context.stroke();
	});

	const zonalBandCenters = [];
	centers.forEach(x => {
		zonalBandCenters.push((x - halfWidth) / halfWidth);
	});

	common.zonalBandCenters = zonalBandCenters;
};

MLB.ronchi.compareActualToPredictedRonchiBands = () => {
	const common = MLB.ronchi.common;
	const mirrorRadius = common.UIMirrorDia / 2;
	const zonalBandCenters = common.zonalBandCenters;
	const RonchiBandsRightPerMirrorRadius = [];
	const RonchiBandsLeftPerMirrorRadius = [];
	let RonchiBandsCombinedPerMirrorRadius = [];
	let RonchiBandsDeviations = [];
	let totalDeviation = 0;
	var avgDeviation;

	common.RonchiBandsToMatchRight.forEach(b => RonchiBandsRightPerMirrorRadius.push(b / mirrorRadius));
	common.RonchiBandsToMatchLeft.forEach(b => RonchiBandsLeftPerMirrorRadius.push(-b / mirrorRadius));
	// [...a1, ...a2] combines both arrays into a single list; then new Set() drops duplicate values; then [...new puts the Set values into an array, which is finally sorted
	RonchiBandsCombinedPerMirrorRadius = [...new Set([...RonchiBandsLeftPerMirrorRadius, ...RonchiBandsRightPerMirrorRadius])].sort((a, b) => a - b);

	zonalBandCenters.forEach(b => {
		// find closest calculated Band
		let minDeviation = Number.MAX_VALUE;
		var closestRonchiBandsCombinedPerMirrorRadiusIx;

		RonchiBandsCombinedPerMirrorRadius.forEach((c, ix) => {
			const deviation = Math.abs(c - b);

			if (deviation < minDeviation) {
				closestRonchiBandsCombinedPerMirrorRadiusIx = ix;
				minDeviation = deviation;
			}
		});
		RonchiBandsDeviations.push({deviation: minDeviation,
									closestRonchiBandsCombinedPerMirrorRadiusIx: closestRonchiBandsCombinedPerMirrorRadiusIx});
		totalDeviation += minDeviation;
	});
	avgDeviation = totalDeviation / RonchiBandsDeviations.length;

	return {avgDeviation: avgDeviation,
			bandCount: RonchiBandsDeviations.length};
};

// RG profiles are ragged and rugged and noisy and include diffraction effects at the edges of the bands and edges of the mirror;
// maybe simpler to smooth then convert to binary with transition based on low and high values then find the centers between the transitions;
// prep the RG by aligning the image vertically then blurring the image slightly
MLB.ronchi.locateRonchiBandCenters = (imageData, width, height) => {
	var horizLine = new Float32Array(width),
		x,
		y,
		sum,
		idx,
		smoothed = new Float32Array(width),
		smoothRadius = 5,
		start,
		end,
		i,
		count,
		binary = [],
		binaryCount,
		binaryTotal,
		binaryMidPt,
		white = 0,
		black = 1,
		startX,
		lastValue,
		currentValue,
		centerXs = [];

	// compress vertically into a single horizontal line of pixels
	for (x = 0; x < width; x++) {
		sum = 0;
		for (y = 0; y < height; y++) {
			idx = (y * width + x) * 4;
			// convert RGB to perceived grayscale brightness because smartphone cameras mimic or naively combine RGB because RGs come in all sorts of colors
			//sum +=  0.299 * imageData[idx] + 0.587 * imageData[idx + 1] + 0.114 * imageData[idx + 2];
			sum += (imageData[idx] + imageData[idx + 1] + imageData[idx + 2]) / 3;
		}
		horizLine[x] = sum / height;
	}

	// smooth the horizLine
	for (x = 0; x < width; x++) {
		sum = 0;
		count = 0;
		start = Math.max(0, x - smoothRadius);
		end = Math.min(width - 1, x + smoothRadius);
		for (i = start; i <= end; i++) {
		  sum += horizLine[i];
		  count++;
		}
		smoothed[x] = sum / count;
	}

	binaryCount = binaryTotal = 0;
	for (x = 0; x < width; x++) {
		binaryCount++;
		binaryTotal += smoothed[x];
	}
	binaryMidPt = binaryTotal / binaryCount;
	// now make the binary array where the Ronchi bands are black
	for (x = 0; x < width; x++) {
		if (smoothed[x] > binaryMidPt) {
			binary[x] = black;
		} else {
			binary[x] = white;
		}
	}

	// locate transitions, calculate centers using 'x'
	startX = 0;
	lastValue = currentValue = binary[0];
	for (x = 1; x < width; x++) {
		currentValue = binary[x];
		// nothing's changed
		if (currentValue === lastValue) {
			continue;
		}
		// transition (0 to 1 or 1 to 0): find center of last run of consistent values
		// x - startX / 2 is (x + startX)/2
		centerXs.push((x + startX) / 2);
		startX = x;
		lastValue = currentValue;
	}
	centerXs.push((x + startX) / 2);

	return centerXs;
};

MLB.ronchi.computeAndDrawThinnedBands = () => {
	var common = MLB.ronchi.common,
		RonchigramSize = common.UIRonchigramSize,
		imageIsAvailable = MLB.ronchi.imageIsAvailable,
		drawBandCenters = MLB.ronchi.drawBandCenters,
		computeNullRonchigram = MLB.ronchi.computeNullRonchigram,
		buildAndDisplayMaxMLTolerancesForZonalErrorCount = MLB.ronchi.buildAndDisplayMaxMLTolerancesForZonalErrorCount,
		fillRect = MLB.sharedLib.fillRect,
		rect = MLB.sharedLib.rect,
		MLToleranceEnvelope = +common.MLToleranceEnvelope().val(),
		shiftCanvasXY = MLB.sharedLib.shiftCanvasXY,
		pastedImageOffsetX = common.pastedImageOffsetX().val(),
		pastedImageOffsetY = common.pastedImageOffsetY().val(),
		RonchigramMatchContext,
		contextRead,
		contextWrite,
		zones = 10;

	// this hides the rotationDiv: comment out during development
	common.imageRotationDiv().hide();

	// create canvas and add it to the document's imageRotationDiv declared in ronchi.html
	common.imageRotationDiv().html("<canvas id='imageRotationCanvas" + "' width='" + RonchigramSize + "' height='" + RonchigramSize + "'></canvas>");
	contextWrite = common.imageRotationCanvas().getContext("2d", {willReadFrequently: true});

	// ideal thinned Ronchi bands (red for ruler)
	// get the context then draw the saved drawnRonchiBandCanvas image onto it, otherwise the existing Ronchi Match image with its pasted image will be used
	contextRead = common.RonchigramMatchCanvas().getContext("2d", {willReadFrequently: true});
	contextRead.drawImage(common.drawnRonchiBandCanvas, 0, 0, RonchigramSize, RonchigramSize);

	contextWrite.strokeStyle = common.redColor;
	contextWrite.lineWidth = common.rulerThickness;
	if (MLToleranceEnvelope === 0) {
		drawBandCenters(contextRead, contextWrite);
	}

	if (common.pastedImageActiveIsChecked() && imageIsAvailable()) {

		// process pasted image (blue for image)
		// get context that was generated from the rotationCanvas then use it to transfer the already pasted image into
		contextRead = common.rotationContext;
		contextRead.drawImage(common.images[common.rotatedImageLit], 0, 0, RonchigramSize, RonchigramSize);
		contextWrite.strokeStyle = common.blueColor;
		contextWrite.lineWidth = common.rulerThickness;
		// shift the canvas per x, y offsets
		shiftCanvasXY(contextRead.canvas, pastedImageOffsetX, pastedImageOffsetY);

		drawBandCenters(contextRead, contextWrite);
	}
	//draws the test image back onto the match image
	// blank existing image then refill with 'white'
	RonchigramMatchContext = common.RonchigramMatchCanvas().getContext('2d');
	// otherwise the thinned bands will be drawn over the Ronchi Match image as saved in drawRonchigramOnCanvas()
	RonchigramMatchContext.reset();
	fillRect(RonchigramMatchContext, "white", rect(0, 0, RonchigramSize, RonchigramSize));
	// blue if desired
	RonchigramMatchContext.filter = `blur(0.5px)`;
	RonchigramMatchContext.drawImage(common.imageRotationCanvas(), 0, 0);

	if (MLToleranceEnvelope !== 0) {
		buildAndDisplayMaxMLTolerancesForZonalErrorCount(MLToleranceEnvelope, zones, false);
	}

	// draws the nulled paraboloid from the updated match image
	computeNullRonchigram();
};

MLB.ronchi.drawBandCenters = (contextRead, contextWrite) => {
	var common = MLB.ronchi.common,
		RonchigramSize = common.UIRonchigramSize,
		locateRonchiBandCenters = MLB.ronchi.locateRonchiBandCenters,
		imageData,
		bytesPerRow = RonchigramSize * 4,
		stepY,
		start,
		end,
		centers,
		centerIx,
		midPt = RonchigramSize / 2,
		x,
		distanceX,
		distanceY;

	for (stepY = 1; stepY < RonchigramSize - 1; stepY++) {
		start = stepY * bytesPerRow;
		end = start + bytesPerRow;

		// band centers canculated from imageData with height of 1, ie, stepY to stepY+1
		imageData = contextRead.getImageData(0, stepY, RonchigramSize, 1).data;
		centers = locateRonchiBandCenters(imageData, RonchigramSize, 1);

		// draw vertical lines at each center

		for (centerIx = 0; centerIx < centers.length; centerIx++) {
			x = centers[centerIx];
			distanceX = Math.abs(x - midPt);
			distanceY = Math.abs(midPt - stepY);

			// ignore centers that are outside of the mirror's rim
			// we could avoid calculating these centers but the cpu time isn't onerous and this is easier to understand/debug
			// 0.95 is the edge clipping factor
			if (distanceX * distanceX + distanceY * distanceY > midPt * midPt * 0.95) {
				continue;
			}
			// match y here to the y's used to calculate the centers[]
			contextWrite.beginPath();
			contextWrite.moveTo(x, stepY);
			contextWrite.lineTo(x, stepY + 1);
			contextWrite.stroke();
		}
	}
};

MLB.ronchi.plotRonchigramsCalcRonchiTape = () => {
	var common = MLB.ronchi.common,
		roundToDecimal = MLB.sharedLib.roundToDecimal,
		imageIsAvailable = MLB.ronchi.imageIsAvailable,
		calcWavefrontErrorForSphericalMirror = MLB.calcLib.calcWavefrontErrorForSphericalMirror,
		findAllowableCorrectionForQuarterWavefront = MLB.calcLib.findAllowableCorrectionForQuarterWavefront,
		mirrorDia = common.UIMirrorDia,
		mirrorDiaInches,
		focalRatio = +common.focalRatio().val(),
		userParabolicCorrection = +common.userParabolicCorrection().val(),
		wavesCorrection,
		allowableCorrection,
		matchingTapeBandStr,
		drawRonchigramOnCanvas = MLB.ronchi.drawRonchigramOnCanvas,
		RonchigramSize = common.UIRonchigramSize,
		loadPastedImageIntoCanvas = MLB.ronchi.loadPastedImageIntoCanvas,
		unitLit;

	if (common.inchesSelected()) {
		mirrorDiaInches = mirrorDia;
		unitLit = common.inchesLit;
	} else {
		mirrorDiaInches = mirrorDia / 25.4;
		unitLit = common.mmLit;
	}
	// parabolic correction tolerance
	allowableCorrection = findAllowableCorrectionForQuarterWavefront(mirrorDiaInches, focalRatio);
	// wavefront errors
	wavesCorrection = calcWavefrontErrorForSphericalMirror(mirrorDiaInches, focalRatio);
	common.waveNotes().html(roundToDecimal(wavesCorrection, common.wavesDecimalPrecision)
			+ ' waves correction fitting paraboloid to spheroid at edge or center; '
			+ roundToDecimal(wavesCorrection / 4, common.wavesDecimalPrecision)
			+ ' waves best fit minimum paraboloidal deviation at 71% zone.'
			+ ' Parabolic correction for 1/4th wavefront can vary from '
			+ roundToDecimal(100 * allowableCorrection, 0)
			+ '%-'
			+ roundToDecimal(100 * (2 - allowableCorrection), 0)
			+ '%.'
	);

	common.RonchiBands = [];

	// build canvases for Ronchigrams...
	// start by 'zeroing out' the html
	common.RonchigramMatchDiv().html("<canvas id='RonchigramMatchCanvas" + "' width='" + RonchigramSize + "' height='" + RonchigramSize + "'></canvas>");
	// now draw the Ronchigram
	drawRonchigramOnCanvas(common.RonchigramMatchCanvas(), userParabolicCorrection);
	// load pasted image into RonchigramMatch canvas
	if (common.pastedImageActiveIsChecked() && imageIsAvailable()) {
		loadPastedImageIntoCanvas(common.RonchigramMatchCanvas(), common.images[common.rotatedImageLit]);
	}
	// display the RonchiBands
	matchingTapeBandStr = "The Ronchi bands horizontally cross the mirror's center at radii: ";
	matchingTapeBandStr += '<b>' + common.RonchiBands.join(', ') + '</b>; ';
	// remove that last '; '
	matchingTapeBandStr = matchingTapeBandStr.slice(0, -2);
	matchingTapeBandStr += ' ' + unitLit;
	matchingTapeBandStr += '. See the <a href="#RonchiTape">Ronchi Tape Band discussion</a>.';
	common.tapeBandsDiv().html(matchingTapeBandStr);
};

MLB.ronchi.stringifyRonchigramDistortions = y => {
	var common = MLB.ronchi.common,
		RGD = common.RGD,
		xs = RGD[y],
		s = '';

	xs.forEach(x => s += x.sphere + ', ' + x.parabola + ', ' + x.distortion + ';');

	return s;
};

MLB.ronchi.calcRonchigramDistortions = () => {
	var common = MLB.ronchi.common,
		mirrorDia = common.UIMirrorDia,
		radiusOfCurvature = common.UIRadiusOfCurvature,
		gratingFreq = +common.gratingFreq().val(),
		gratingROCOffset = +common.gratingROCOffset().val(),
		RonchigramSize = common.UIRonchigramSize,
		userParabolicCorrection = +common.userParabolicCorrection().val(),
		DRF = common.distortionResolutionFactor,
		int = MLB.sharedLib.int,
		getInterpolatedCorrection = MLB.ronchi.getInterpolatedCorrection,
		mirrorRadius = mirrorDia / 2,
		scalingFactor,
		scaledMirrorRadius,
		scaledMirrorRadiusSquared,
		scaledRadiusOfCurvature,
		scaledGratingROCOffset,
		scaledLineWidth,
		scaledMirrorZoneSquared,
		scaledMirrorZone,
		x,
		y,
		ySquared,
		userErrorCorrectionFactor,
		zonalRoC,
		gratingToZonalRoC,
		xAtGrating,
		xGratingLineNumberDoubled,
		intXGratingLineNumberDoubled,
		xGratingLineNumberDoubledSphere,
		parabolicDistortion,
		RGD = [],
		RGD_NoUserError = [];

	// if gratingROCOffset === 0 then xGratingLineNumberDoubledSphere becomes 0 and parabolicDistortion becomes infinite
	if (gratingROCOffset === 0) {
		gratingROCOffset = common.smallestZeroGratingROCOffsetForNullRonchigram;
	}
	// eg, 2 means that the RonchigramDistortions array is twice the size in x and twice the size in y for an area increase of 4x of the RonchigramSize;
	// this to fill in the voids that occur while nullping the Ronchigram
	scalingFactor = RonchigramSize / mirrorDia * DRF;
	scaledMirrorRadius = int(mirrorRadius * scalingFactor);
	scaledMirrorRadiusSquared = scaledMirrorRadius * scaledMirrorRadius;
	scaledRadiusOfCurvature = radiusOfCurvature * scalingFactor;
	scaledGratingROCOffset = gratingROCOffset * scalingFactor;
	scaledLineWidth = scalingFactor / (2 * gratingFreq);

	// calculate just one quadrant that later can be applied to the other three quadrants (note that scaledMirrorRadius is increased by DRF here)
	for (y = 0; y < scaledMirrorRadius; y++) {
		ySquared = y * y;
		RGD[y] = [];
		RGD_NoUserError[y] = [];

		for (x = 0; x < scaledMirrorRadius; x++) {
			scaledMirrorZoneSquared = ySquared + x * x;
			if (scaledMirrorZoneSquared > scaledMirrorRadiusSquared) {
				break; // done with 'x' for loop
			}
			scaledMirrorZone = Math.sqrt(scaledMirrorZoneSquared);
			userErrorCorrectionFactor = getInterpolatedCorrection(common.userZonalCorrections, scaledMirrorZone / scaledMirrorRadius);

			// include userErrorCorrectionFactor
			// same core formula found in calcRonchiBands(); but here the scalingFactor is increased by DRF which means that the scaledMirrorRadius is increased by DRF too so cannot euse the zonalRoC values
			zonalRoC = scaledRadiusOfCurvature + scaledMirrorZoneSquared / scaledRadiusOfCurvature * userParabolicCorrection * userErrorCorrectionFactor;
			gratingToZonalRoC = scaledRadiusOfCurvature + scaledGratingROCOffset * 2 - zonalRoC;
			xAtGrating = Math.abs(gratingToZonalRoC * x / zonalRoC);
			xGratingLineNumberDoubled = xAtGrating / scaledLineWidth;
			intXGratingLineNumberDoubled = int(xGratingLineNumberDoubled + 0.5);
			// calculate for sphere, ie, no parab correction
			xGratingLineNumberDoubledSphere = Math.abs(scaledGratingROCOffset * 2 * x / scaledRadiusOfCurvature / scaledLineWidth);
			parabolicDistortion = xGratingLineNumberDoubled / xGratingLineNumberDoubledSphere;
			RGD[y][x] = {
				sphere: xGratingLineNumberDoubledSphere,
				parabola: xGratingLineNumberDoubled,
				distortion: parabolicDistortion
			};

			// and again but do not include userErrorCorrectionFactor: zonal circular rulers and central obstruction are independent of any user error correction factors
			zonalRoC = scaledRadiusOfCurvature + scaledMirrorZoneSquared / scaledRadiusOfCurvature * userParabolicCorrection;
			gratingToZonalRoC = scaledRadiusOfCurvature + scaledGratingROCOffset * 2 - zonalRoC;
			xAtGrating = Math.abs(gratingToZonalRoC * x / zonalRoC);
			xGratingLineNumberDoubled = xAtGrating / scaledLineWidth;
			intXGratingLineNumberDoubled = int(xGratingLineNumberDoubled + 0.5);
			// calculate for sphere, ie, no parab correction
			// not needed for no user error situation
			// xGratingLineNumberDoubledSphere = Math.abs(scaledGratingROCOffset * 2 * x / scaledRadiusOfCurvature / scaledLineWidth);
			parabolicDistortion = xGratingLineNumberDoubled / xGratingLineNumberDoubledSphere;
			RGD_NoUserError[y][x] = {
				distortion: parabolicDistortion
			};
		}
	}
	common.RGD = RGD;
	common.RGD_NoUserError = RGD_NoUserError;
};

MLB.ronchi.computeNullRonchigram = () => {
	var common = MLB.ronchi.common,
		RonchigramSize = common.UIRonchigramSize,
		showBullseyeZones = common.showBullseyeZones()[common.yes].checked,
		DRF = common.distortionResolutionFactor,
		int = MLB.sharedLib.int,
		point = MLB.sharedLib.point,
		nullSetPixel = MLB.ronchi.nullSetPixel,
		setImageDataToBackgroundBandColor = MLB.ronchi.setImageDataToBackgroundBandColor,
		calcRonchigramDistortions = MLB.ronchi.calcRonchigramDistortions,
		calcNullRonchiBandRulers = MLB.ronchi.calcNullRonchiBandRulers,
		calcZonalCircularRulers = MLB.ronchi.calcZonalCircularRulers,
		calcCentralObstructionNull = MLB.ronchi.calcCentralObstructionNull,
		nullCanvas,
		context,
		nullImageData,
		pastedImageContext,
		origImg,
		RonchiCenter,
		RGD,
		distortionLength,
		distortion,
		dx,
		maxDistortion,
		maxX = 0,
		distortionDRXSet = [],
		distortionNewCount = 0,
		distortionAlreadySetCount = 0,
		scalingFactor,
		scaleNullRonchigram = MLB.ronchi.scaleNullRonchigram;

	calcRonchigramDistortions();
	RGD = common.RGD;
	distortionLength = RGD[0].length;
	maxDistortion = 0;
	for (dx = 0; dx < distortionLength; dx++) {
		distortion = RGD[0][dx].distortion;
		if (distortion > maxDistortion) {
			maxDistortion = distortion;
		}
	}

	// RonchigramSize is size of first Ronchigram
	RonchiCenter = point(RonchigramSize / 2, RonchigramSize / 2);

	common.RonchigramNullDiv().html("<canvas id='RonchigramNullCanvas" + "' width='" + RonchigramSize + "' height='" + RonchigramSize + "'></canvas>");
	nullCanvas = common.RonchigramNullCanvas();
	context = nullCanvas.getContext("2d", {willReadFrequently: true});
	nullImageData = context.createImageData(nullCanvas.width, nullCanvas.height);
	setImageDataToBackgroundBandColor(nullImageData, nullCanvas.width, nullCanvas.height);

	/* apply the calculated ideal distortion quadrant to each original Ronchigram quadrant, filling in gaps;
	   distortion calculated in calcRonchiBands() by comparing the parabolic ray height at the offset grating to the spherical ray height
	   while we have the x,y distortion, get the original image x,y pixels from each quadrant and apply the distortion to get the new nulled x,y pixels;
	   start at the originating Ronchigram center, working outward horizontally and vertically, +-x,+-y for each quadrant as needed;
	  */

	// make one call to pastedImageContext() as Firefox is impossibly slow otherwise (~1 minute to make pastedImageContext() on individual x,u basis)
	pastedImageContext = common.pastedImageRonchiCanvas().getContext("2d", {willReadFrequently: true});
	origImg = pastedImageContext.getImageData(0, 0, RonchigramSize, RonchigramSize).data;

	RGD.forEach((RGDy, yIx) => {
		RGDy.forEach((RGDx, xIx) => {
			var distortionRatio,
				distortionOffsetX,
				distortionOffsetY,
				yDir,
				xDir,
				yIx_DRF,
				xIx_DRF,
				distortionOffsetY_DRF,
				distortionOffsetX_DRF;

			// ie, 75% zone is at Math.pow(yIx / distortionLength, 2) + Math.pow(xIx / distortionLength, 2) === Math.sqrt(0.75)

			/* eg, distortionRatios for default Ronchigram 12F5:
				yIx,xIx: 0,0    = NaN
						 0,1    = 0.577
						 0,124  = 1
						 62,1   = 0.683
						 62,108 = 1.004
						 120,35 = 1.007
				16F2.9 inside RoC example, distortionRatio at:
						 0,1   = 0.126 (distortion = 1.0000195706001; distortion varies from ~1 to ~8; maxDistortion = 7.969608521281272 which occurs on final 'x')
				25F2.6 outside RoC example ,distortionRatio at:
						 0,1   = 1 (distortion = 0.999995100864859; distortion varies from ~1 to ~0.23; maxDistortion = 0.999995100864859 which occurs on initial 'x'; parabola varies from 0 to 4.37883185253084, with max of 8.41948051098935 @ row of 263 out of 400)
			*/
			distortion = RGDx.distortion;
			distortionRatio = Math.abs(distortion / maxDistortion);

			distortionOffsetY = int(yIx * distortionRatio + 0.5); // adjust for any scaling here...
			distortionOffsetX = int(xIx * distortionRatio + 0.5); // adjust for any scaling here...

			// set MaxX for scaling later
			if (distortionOffsetX > maxX) {
				maxX = distortionOffsetX;
			}

			// DRF = distortion resolution factor: need more resolution in the distortion array compared to the Ronchigram so that, when the Ronchigram is nulled, there are no gaps in the displayed pixels
			yIx_DRF = yIx / DRF;
			xIx_DRF = xIx / DRF;
			distortionOffsetY_DRF = distortionOffsetY / DRF;
			distortionOffsetX_DRF = distortionOffsetX / DRF;

			if (!showBullseyeZones) {
				// don't repeat already set pixels (can cause a shift of a pixel or so in the final nulled Ronchigram)
				if (!distortionDRXSet[distortionOffsetY_DRF]) {
					distortionDRXSet[distortionOffsetY_DRF] = [];
				}
				if (!distortionDRXSet[distortionOffsetY_DRF][distortionOffsetX_DRF]) {
					distortionDRXSet[distortionOffsetY_DRF][distortionOffsetX_DRF] = true;
					distortionNewCount++;
				} else {
					distortionAlreadySetCount++;
					// remember we are in an anonymous lambda function from the inner forEach
					return;
				}
			}

			// lower right quadrant
			xDir = 1;
			yDir = 1;
			nullSetPixel(yIx_DRF, xIx_DRF, yDir, xDir, distortionOffsetY_DRF, distortionOffsetX_DRF, RonchiCenter, nullImageData, origImg);
			// upper right quadrant
			xDir = 1;
			yDir = -1;
			nullSetPixel(yIx_DRF, xIx_DRF, yDir, xDir, distortionOffsetY_DRF, distortionOffsetX_DRF, RonchiCenter, nullImageData, origImg);
			// upper left quadrant
			xDir = -1;
			yDir = -1;
			nullSetPixel(yIx_DRF, xIx_DRF, yDir, xDir, distortionOffsetY_DRF, distortionOffsetX_DRF, RonchiCenter, nullImageData, origImg);
			// lower left quadrant
			xDir = -1;
			yDir = 1;
			nullSetPixel(yIx_DRF, xIx_DRF, yDir, xDir, distortionOffsetY_DRF, distortionOffsetX_DRF, RonchiCenter, nullImageData, origImg);
		});
	});

	//console.log('distortions already set ' + distortionAlreadySetCount + '; new distortions ' + distortionNewCount);

	// maxX is 0 for RoC grating offset of 0
	if (maxX === 0) {
		return;
	}

	context.putImageData(nullImageData, 0, 0);

	// scaling needed to maintain nulled Ronchigram size when outside RoC with looping: the loops wrap back on themselves, reducing the max Ronchigram width/height;
	// scaling here reduces resolution but is easier and faster; could scale earlier during the parabolic distortion calculations but that means many more calcs et al;
	// scalingFactor is never less than 1;
	scalingFactor = distortionLength / maxX;
	if (scalingFactor > 1) {
		scaleNullRonchigram(context, scalingFactor);
	}

	calcNullRonchiBandRulers(DRF, maxDistortion, scalingFactor);
	calcZonalCircularRulers(RonchiCenter, DRF, maxDistortion, scalingFactor);
	calcCentralObstructionNull(RonchiCenter, DRF, maxDistortion, scalingFactor);

	common.nullContext = context;
};

MLB.ronchi.returnConcatenatedMirrorDiaFocalRatio = () => {
	var common = MLB.ronchi.common,
		roundToDecimal = MLB.sharedLib.roundToDecimal,
		mirrorDia = +common.UIMirrorDia,
		focalRatio = +common.focalRatio().val();

	return roundToDecimal(mirrorDia, common.dimensionDecimalPrecision)
			+ 'F'
			+ roundToDecimal(focalRatio, common.dimensionDecimalPrecision);
};

MLB.ronchi.scaleNullRonchigram = (context, scalingFactor) => {
	var common = MLB.ronchi.common,
		RonchigramSize = common.UIRonchigramSize,
		scaleImageData = MLB.sharedLib.scaleImageData,
		cornerOffsetXY;

	cornerOffsetXY = RonchigramSize * (scalingFactor - 1) / 2;
	context.putImageData(scaleImageData(context.getImageData(0, 0, RonchigramSize, RonchigramSize), scalingFactor), -cornerOffsetXY, -cornerOffsetXY);
};

MLB.ronchi.calcNulledStretchedScaledIx = (v, DRF, maxDistortion, scalingFactor) => {
	var common = MLB.ronchi.common,
		int = MLB.sharedLib.int,
		mirrorDia = common.UIMirrorDia,
		// note: user zonal errors are not used here...
		RGD = common.RGD_NoUserError,
		RonchiBandRelativeX,
		maxIx,
		nulledIx,
		distortion,
		distortionRatio,
		nullIxStretch,
		nullIxStretchScaled;

	RonchiBandRelativeX = v / mirrorDia * 2;
	maxIx = RGD[0].length; // eg, 125
	nulledIx = int(RonchiBandRelativeX * maxIx); // not + 0.5 which results in wrong nulledIx
	distortion = RGD[0][nulledIx].distortion;
	distortionRatio = Math.abs(distortion / maxDistortion);
	nullIxStretch = int(nulledIx * distortionRatio / DRF + 0.5); // round to nearest index before stretching the Ronchigram (when outside RoC with bullseye)
	nullIxStretchScaled = int(nullIxStretch * scalingFactor + 0.5);
	/*
	console.log('RonchiBandRelativeX: ' + RonchiBandRelativeX
			+ ', nulledIx: ' + nulledIx
			+ ', distortion: ' + distortion
			+ ', distortionRatio: ' + distortionRatio
			+ ', nullIxStretch: ' + nullIxStretch
			+ ', scalingFactor: ' + scalingFactor
			+ ', nullIxStretchScaled: ' + nullIxStretchScaled
			+ '\n');
	*/
	return nullIxStretchScaled;
};

/*
default example:
RonchiBandRelativeX: 0,                   nulledIx: 0,   distortion: NaN,                 distortionRatio: NaN,                 nullIxStretch: 0,   scalingFactor: 1,                  nullIxStretchScaled: 0
RonchiBandRelativeX: 0.43333333333333335, nulledIx: 173, distortion: 1.1397591898001271,  distortionRatio: 0.6543114053020872,  nullIxStretch: 57,  scalingFactor: 1,                  nullIxStretchScaled: 57
RonchiBandRelativeX: 0.7233333333333333,  nulledIx: 289, distortion: 1.389691118875957,   distortionRatio: 0.7977919871714432,  nullIxStretch: 115, scalingFactor: 1,                  nullIxStretchScaled: 115
RonchiBandRelativeX: 0.9233333333333333,  nulledIx: 369, distortion: 1.634776674581454,   distortionRatio: 0.9384903696087267,  nullIxStretch: 173, scalingFactor: 1,                  nullIxStretchScaled: 173

set FR to 3 and grating offset to 0.36 for outside of RoC:
RonchiBandRelativeX: 0,                   nulledIx: 0,   distortion: NaN,                 distortionRatio: NaN,                 nullIxStretch: 0,   scalingFactor: 2.1739130434782608, nullIxStretchScaled: 0
RonchiBandRelativeX: 0.17500000000000002, nulledIx: 70,  distortion: 0.9785245325429985,  distortionRatio: 0.9785288221005743,  nullIxStretch: 34,  scalingFactor: 2.1739130434782608, nullIxStretchScaled: 74
RonchiBandRelativeX: 0.375,               nulledIx: 150, distortion: 0.9014634146341465,  distortionRatio: 0.9014673663789325,  nullIxStretch: 68,  scalingFactor: 2.1739130434782608, nullIxStretchScaled: 148 <= should agree with each other
RonchiBandRelativeX: 0.6933333333333334,  nulledIx: 277, distortion: 0.6647610048982241,  distortionRatio: 0.6647639190107576,  nullIxStretch: 92,  scalingFactor: 2.1739130434782608, nullIxStretchScaled: 200
RonchiBandRelativeX: 0.9633333333333334,  nulledIx: 385, distortion: 0.35438245057567563, distortionRatio: 0.35438400408187304, nullIxStretch: 68,  scalingFactor: 2.1739130434782608, nullIxStretchScaled: 148 <= should agree with each other
*/

// eg, defaults: 0, 57, 115, 173
MLB.ronchi.calcNullRonchiBandRulers = (DRF, maxDistortion, scalingFactor) => {
	var common = MLB.ronchi.common,
		RonchiBands = common.RonchiBands,
		calcNulledStretchedScaledIx = MLB.ronchi.calcNulledStretchedScaledIx,
		nullIxStretchScaled,
		nullRonchiBands = [];

	RonchiBands.forEach(t => {
		nullIxStretchScaled = calcNulledStretchedScaledIx(t, DRF, maxDistortion, scalingFactor);
		nullRonchiBands.push(nullIxStretchScaled);
	});
	common.nullRonchiBands = nullRonchiBands;
};

MLB.ronchi.drawNullRonchiBandRulers = (context, RonchigramSize) => {
	var common = MLB.ronchi.common,
		nullRonchiBands = common.nullRonchiBands,
		RonchiBandsLeftRight = +common.RonchiBandsLeftRight().val(),
		RonchiGrid = common.RonchiGrid()[common.yes].checked,
		rulerThickness = common.rulerThickness,
		drawLine = MLB.sharedLib.drawLine,
		point = MLB.sharedLib.point,
		midPt = RonchigramSize / 2,
		nullRonchiBandsSpacing,
		nullRonchiBandsAdjustment,
		nullRonchiBandsLength = nullRonchiBands.length;

	if (RonchiBandsLeftRight !== 0) {
		nullRonchiBandsSpacing = nullRonchiBands[nullRonchiBandsLength - 1] / (nullRonchiBandsLength - 1);
		// divide by 2 because left/right ranges from -0.5 to 0 to 0.5
		nullRonchiBandsAdjustment = RonchiBandsLeftRight * nullRonchiBandsSpacing / 2;
	} else {
		nullRonchiBandsAdjustment = 0;
	}

	// nullRonchiBands for the default example are: [0, 57, 115, 173]
	// vertical: 1st right hand side then left hand side
	nullRonchiBands.forEach(ix => {
		var x = ix + nullRonchiBandsAdjustment;

		drawLine(context, common.redColor, rulerThickness, point(x + midPt, 0), point(x + midPt, RonchigramSize));

		x = ix - nullRonchiBandsAdjustment;
		drawLine(context, common.redColor, rulerThickness, point(midPt - x, 0), point(midPt - x, RonchigramSize));
	});

	// horizontal: 1st bottom half then top half
	if (RonchiGrid) {
		nullRonchiBands.forEach(ix => {
			drawLine(context, common.redColor, rulerThickness, point(0, ix + midPt), point(RonchigramSize, ix + midPt));
			drawLine(context, common.redColor, rulerThickness, point(0, midPt - ix), point(RonchigramSize, midPt - ix));
		});
	}
};

MLB.ronchi.calcZonalCircularRulers = (RonchiCenter, DRF, maxDistortion, scalingFactor) => {
	var common = MLB.ronchi.common,
		mirrorDia = common.UIMirrorDia,
		circularZonalRulerCount = +common.circularZonalRulerCount().val(),
		calcNulledStretchedScaledIx = MLB.ronchi.calcNulledStretchedScaledIx,
		zIx,
		z,
		nullIxStretchScaled,
		zonalCircularRulersNulled = [];

	for (zIx = 0; zIx < circularZonalRulerCount; zIx++) {
		z = mirrorDia / 2 * zIx / circularZonalRulerCount;

		nullIxStretchScaled = calcNulledStretchedScaledIx (z, DRF, maxDistortion, scalingFactor);
		zonalCircularRulersNulled.push(nullIxStretchScaled);
	}

	common.zonalCircularRulersNulled = zonalCircularRulersNulled;
};

MLB.ronchi.drawZonalCircularRulers = (context, RonchigramSize) => {
	var common = MLB.ronchi.common,
		zonalCircularRulersNulled = common.zonalCircularRulersNulled,
		circularZonalRulerCount = +common.circularZonalRulerCount().val(),
		adjustRulerThickness = MLB.ronchi.adjustRulerThickness,
		redColor = common.redColor,
		drawCircle = MLB.sharedLib.drawCircle,
		point = MLB.sharedLib.point;

	zonalCircularRulersNulled.forEach((value, ix) => drawCircle(context,
			point(RonchigramSize / 2, RonchigramSize / 2),
			value,
			adjustRulerThickness(ix, circularZonalRulerCount),
			redColor));
};

MLB.ronchi.calcCentralObstructionNull = (RonchiCenter, DRF, maxDistortion, scalingFactor) => {
	var common = MLB.ronchi.common,
		calcNulledStretchedScaledIx = MLB.ronchi.calcNulledStretchedScaledIx,
		centralObstruction = +common.centralObstruction().val(),
		nullIxStretchScaled;

	nullIxStretchScaled = calcNulledStretchedScaledIx(centralObstruction / 2, DRF, maxDistortion, scalingFactor);
	common.centralObstructionNullIx = nullIxStretchScaled;
};

MLB.ronchi.drawCentralObstructionNull = (context, RonchigramSize) => {
	var common = MLB.ronchi.common,
		centralObstructionNullIx = common.centralObstructionNullIx,
		point = MLB.sharedLib.point,
		fillCircle = MLB.sharedLib.fillCircle;

	fillCircle(context, point(RonchigramSize / 2, RonchigramSize / 2), centralObstructionNullIx, common.blackColor);
};

MLB.ronchi.nullSetPixel = (yIx, xIx, yDir, xDir, distortionOffsetY, distortionOffsetX, RonchiCenter, nullImageData, origImg) => {
	var setPixel = MLB.sharedLib.setPixel,
		int = MLB.sharedLib.int,
		origY = int(RonchiCenter.y + yIx * yDir),
		origX = int(RonchiCenter.x + xIx * xDir),
		RonchigramWidth = RonchiCenter.x * 2,
		origIx = (origY * RonchigramWidth + origX) * 4,
		newY = int(RonchiCenter.y + distortionOffsetY * yDir),
		newX = int(RonchiCenter.x + distortionOffsetX * xDir);

	setPixel(nullImageData, newX, newY, origImg[origIx], origImg[origIx + 1], origImg[origIx + 2], origImg[origIx + 3]);
};

MLB.ronchi.setImageDataToBackgroundBandColor = (imageData, width, height) => {
	var common = MLB.ronchi.common,
		backgroundRed = common.backgroundBandColorRed,
		backgroundGreen = common.backgroundBandColorGreen,
		backgroundBlue = common.backgroundBandColorBlue,
		opaque = common.opaque,
		setPixel = MLB.sharedLib.setPixel,
		x,
		y;

	for(x = 0; x < width; x++) {
		for (y = 0; y < height; y++) {
			setPixel(imageData, x, y, backgroundRed, backgroundGreen, backgroundBlue, opaque);
		}
	}
};

MLB.ronchi.savePastedImage = image => {
	var common = MLB.ronchi.common;

	common.images[common.pastedImageLit] = image;
	common.images[common.rotatedImageLit] = image;
};

MLB.ronchi.saveRotatedImage = image => {
	var common = MLB.ronchi.common;

	common.images[common.rotatedImageLit] = image;
};

MLB.ronchi.resetRotation = () => {
	var common = MLB.ronchi.common;

	common.rotateImageDeg().val(0);
};

MLB.ronchi.setPastedImageDefaults = () => {
	var common = MLB.ronchi.common;

	common.pastedImageOffsetX().val(0);
	common.pastedImageOffsetY().val(0);
	common.pastedImageName().val('');
};

MLB.ronchi.imageIsAvailable = () => {
	var common = MLB.ronchi.common;

	return common.images[common.pastedImageLit] !== undefined;
};

MLB.ronchi.setPastedImageActive = () => {
	var common = MLB.ronchi.common,
		imageIsAvailable = MLB.ronchi.imageIsAvailable;

	if (imageIsAvailable()) {
		common.pastedImageActive()[common.yes].checked = true;
	} else {
		common.pastedImageActive()[common.no].checked = true;
		alert(common.noPastedImageMsg);
	}
};

MLB.ronchi.setPastedImageInactive = () => {
	var common = MLB.ronchi.common;

	common.pastedImageActive()[common.no].checked = true;
};

MLB.ronchi.loadPastedImage = e => {
	var common = MLB.ronchi.common,
		savePastedImage = MLB.ronchi.savePastedImage,
		loadPastedImageIntoCanvas = MLB.ronchi.loadPastedImageIntoCanvas,
		setPastedImageDefaults = MLB.ronchi.setPastedImageDefaults,
		setPastedImageActive = MLB.ronchi.setPastedImageActive,
		godProcess = MLB.ronchi.godProcess,
		canvas = common.pastedImageRonchiCanvas();    // return $('[id=RonchigramMatchCanvas]')[0];

	savePastedImage(e.target);                        // common.images['pastedImage'] = image;
	loadPastedImageIntoCanvas(canvas, e.target);      // context.drawImage(image, xoffset, yoffset, size, size);
	setPastedImageDefaults();
	setPastedImageActive();

	godProcess();
};

MLB.ronchi.copyClipboardImage = e => {
	var common = MLB.ronchi.common,
		items,
		ix,
		imageItem,
		blob,
		objectURL,
		source,
		pastedImage,
		loadPastedImage = MLB.ronchi.loadPastedImage;

	e.preventDefault();

	if (e.clipboardData) {
		items = e.clipboardData.items;
		// items can be array of url and image
		for (ix = 0; ix < items.length; ix++) {
			// eg, "image/png"
			if (items[ix].type.indexOf("image") > -1) {
				imageItem = items[ix];
				break;
			}
		}
		if (imageItem) {
			blob = imageItem.getAsFile();
			objectURL = window.URL || window.webkitURL;
			source = objectURL.createObjectURL(blob);

			pastedImage = new Image();
			pastedImage.onload = loadPastedImage;
			pastedImage.src = source;
			return;
		}
	}
	alert(common.noImageInClipboardMsg);
};

MLB.ronchi.setDropEffectToCopy = e => {
	e.stopPropagation();
	e.preventDefault();
	e.dataTransfer.dropEffect = 'copy';
};

MLB.ronchi.dragAndDropImage = e => {
	var common = MLB.ronchi.common,
		files,
		file,
		ix,
		objectURL,
		source,
		pastedImage,
		loadPastedImage = MLB.ronchi.loadPastedImage;

	e.stopPropagation();
	e.preventDefault();
	files = e.dataTransfer.files;

	for (ix = 0; ix < files.length; ix++) {
		file = files[ix];
		if (file.type.match(/image.*/)) {
			objectURL = window.URL || window.webkitURL;
			source = objectURL.createObjectURL(file);

			pastedImage = new Image();
			pastedImage.onload = loadPastedImage;
			pastedImage.src = source;
			return;
		}
	}
	alert(common.fileIsNotAnImageMsg);
};

MLB.ronchi.deleteImage = () => {
	var common = MLB.ronchi.common,
		godProcess = MLB.ronchi.godProcess,
		setPastedImageInactive = MLB.ronchi.setPastedImageInactive;

	common.images = {};
	setPastedImageInactive();
	godProcess();
};

MLB.ronchi.displayMatchBandsDivNoPastedImage = ()=> {
	const common = MLB.ronchi.common;

	common.matchBandsDiv().html('<br><br><br><center>No pasted image<br><br><br><br>');
};

MLB.ronchi.removeImage = () => {
	var godProcess = MLB.ronchi.godProcess,
		setPastedImageInactive = MLB.ronchi.setPastedImageInactive,
		displayMatchBandsDivNoPastedImage = MLB.ronchi.displayMatchBandsDivNoPastedImage;

	// note: not common.images = undefined;
	setPastedImageInactive();
	displayMatchBandsDivNoPastedImage();
	godProcess();
};

MLB.ronchi.pasteExampleRonchigram = exampleImage => {
	var common = MLB.ronchi.common,
		roundToDecimal = MLB.sharedLib.roundToDecimal,
		savePastedImage = MLB.ronchi.savePastedImage,
		loadPastedImageIntoCanvas = MLB.ronchi.loadPastedImageIntoCanvas,
		setPastedImageActive = MLB.ronchi.setPastedImageActive,
		resetCorrectionFactors = MLB.ronchi.resetCorrectionFactors,
		godProcess = MLB.ronchi.godProcess,
		canvas = common.pastedImageRonchiCanvas(),
		image = new Image(),
		mirrorDia,
		RoC,
		ix = 0,
		imgSrc,
		MLErrorsGraphStrategy = MLB.ronchi.MLErrorsGraphStrategy,
		zonalCorrectionsArray,
		setNameIndexedElementValue = MLB.ronchi.setNameIndexedElementValue,
		removeImage = MLB.ronchi.removeImage;

	// all examples are in inches
	common.UOM()[common.inches].checked = true;
	common.gratingROCOffset().attr('step', common.gratingROCOffsetChangeInches);
	common.sliderROCOffset().attr({min: -common.sliderROCOffsetMinMaxInches, max: common.sliderROCOffsetMinMaxInches, step: common.gratingROCOffsetChangeInches});

	mirrorDia = exampleImage[ix++];
	common.mirrorDia().val(mirrorDia);
	common.UIMirrorDia = mirrorDia;

	RoC = exampleImage[ix++];
	common.radiusOfCurvature().val(RoC);
	common.UIRadiusOfCurvature = RoC;
	common.focalLength().val(roundToDecimal(RoC / 2, common.focalLengthPrecision));
	common.focalRatio().val(roundToDecimal(RoC / mirrorDia / 2, common.focalRatioPrecision));

	common.centralObstruction().val(exampleImage[ix++]);
	common.gratingFreq().val(exampleImage[ix++]);

	common.gratingROCOffset().val(exampleImage[ix]);
	common.sliderROCOffset().val(exampleImage[ix++]);

	common.userParabolicCorrection().val(exampleImage[ix]);
	common.sliderParabolicCorrection().val(exampleImage[ix++]);

	common.invertBands()[common.yes].checked = exampleImage[ix++];
	common.invertBands()[common.no].checked = !common.invertBands()[common.yes].checked;

	common.thinBands()[common.yes].checked = exampleImage[ix++];
	common.thinBands()[common.no].checked = !common.thinBands()[common.yes].checked;

	common.RonchiGrid()[common.yes].checked = exampleImage[ix++];
	common.RonchiGrid()[common.no].checked = !common.RonchiGrid()[common.yes].checked;

	common.MLToleranceEnvelope().val(exampleImage[ix]);
	common.wavefrontError().val(roundToDecimal(exampleImage[ix++] / 7, common.envelopePrecision));

	common.RonchiBandsLeftRight().val(exampleImage[ix]);
	common.sliderRonchiBandsLeftRight().val(exampleImage[ix++]);

	common.circularZonalRulerCount().val(exampleImage[ix++]);
	common.pastedImageTransparency().val(exampleImage[ix++]);
	common.pastedImageOffsetX().val(exampleImage[ix++]);
	common.pastedImageOffsetY().val(exampleImage[ix++]);
	common.rotateImageDeg().val(exampleImage[ix++]);
	imgSrc = exampleImage[ix++];

	common.showBullseyeZones()[common.yes].checked = exampleImage[ix++];
	common.showBullseyeZones()[common.no].checked = !common.showBullseyeZones()[common.yes].checked;

	common.pastedImageName().val(exampleImage[ix++]);
	common.drawMLErrorsStrategy = exampleImage[ix++];

	resetCorrectionFactors();
	if (exampleImage[ix]) {
		zonalCorrectionsArray = exampleImage[ix];
		for (ix = 0; ix < zonalCorrectionsArray.length; ix++) {
			setNameIndexedElementValue(common.zoneIdLit, ix, zonalCorrectionsArray[ix][0]);
			setNameIndexedElementValue(common.zoneCorrectionIdLit, ix, zonalCorrectionsArray[ix][1]);
		}
	}

	if (imgSrc) {
		image.src = imgSrc;

		image.onload = e => {
			var rotateImageAngleChanged = MLB.sharedLib.rotateImageAngleChanged,
				resetRotation = MLB.ronchi.resetRotation,
				saveRotatedImage = MLB.ronchi.saveRotatedImage;


			savePastedImage(e.target);
			loadPastedImageIntoCanvas(canvas, e.target);
			setPastedImageActive();
			MLErrorsGraphStrategy();
			rotateImageAngleChanged(common.images[common.pastedImageLit], common.rotateImageDeg().val(), resetRotation, saveRotatedImage, godProcess);
		};
	} else {
		removeImage();
		common.images[common.pastedImageLit] = common.images[common.rotatedImageLit] = undefined;
		godProcess();
	}
};

MLB.ronchi.scrollToTop = () => {
	$('html,body').animate({
		scrollTop: $('#topDiv').offset().top
	});
};

MLB.ronchi.getLocalStorageName = () => {
	var common = MLB.ronchi.common;

	return common.MatchingRonchiTestLit + common.dataName().val();
};

MLB.ronchi.showMatchingRonchiLocalStorageItems = () => {
  var common = MLB.ronchi.common,
	  findMatchingLocalStorageItems = MLB.sharedLib.findMatchingLocalStorageItems,
	  items = findMatchingLocalStorageItems(common.MatchingRonchiTestLit);

	alert(common.localStorageNamesLit + items.join('\n'));
};

MLB.ronchi.removeMatchingRonchiLocalStorageItems = () => {
  var common = MLB.ronchi.common,
	  removeMatchingLocalStorageItems = MLB.sharedLib.removeMatchingLocalStorageItems;

	removeMatchingLocalStorageItems(common.MatchingRonchiTestLit);
};

MLB.ronchi.getNameIndexedElement = (name, ix) => {
	return $('[' + name + ix + ']');
};

MLB.ronchi.getNameIndexedElementValue = (name, ix) => {
	return MLB.ronchi.getNameIndexedElement(name, ix).val();
};

MLB.ronchi.setNameIndexedElementValue = (name, ix, val) => {
	MLB.ronchi.getNameIndexedElement(name, ix).val(val);
};

MLB.ronchi.getNameIndexedElementChBoxValue = (name, ix) => {
	return MLB.ronchi.getNameIndexedElement(name, ix).is(':checked');
};

MLB.ronchi.setNameIndexedElementChBoxValue = (name, ix, val) => {
	MLB.ronchi.getNameIndexedElement(name, ix).prop('checked', val);
};

MLB.ronchi.setIdIndexedLabelValue = (id, ix, val) => {
	$('[' + id + ix + ']').html(val);
};

MLB.ronchi.setIdIndexedLabelBackground = (id, ix, val) => {
	$('[' + id + ix + ']').css('background-color', val);
};

MLB.ronchi.setIdLabelBackground = (id, val) => {
	id.css('background-color', val);
};

MLB.ronchi.putData = () => {
	var common = MLB.ronchi.common,
		zonalErrorCount = common.zonalErrorCount,
		getLocalStorageName = MLB.ronchi.getLocalStorageName,
		getNameIndexedElementValue = MLB.ronchi.getNameIndexedElementValue,
		dataToSave,
		ix,
		zone,
		correction,
		zonalReading,
		zonalCorrectionTable = [];

	for (ix = 0; ix <= zonalErrorCount; ix++) {
		zone = parseFloat(getNameIndexedElementValue(common.zoneIdLit, ix));
		correction = parseFloat(getNameIndexedElementValue(common.zoneCorrectionIdLit, ix));
		zonalReading = parseFloat(getNameIndexedElementValue(common.ZonalReadingUserIdLit, ix));
		zonalCorrectionTable.push({zone: zone, correctionFactor: correction, zonalReading: zonalReading});
	}

	dataToSave = {
		mirrorDia: common.UIMirrorDia,
		radiusOfCurvature: common.UIRadiusOfCurvature,
		focalLength: common.focalLength().val(),
		focalRatio: common.focalRatio().val(),
		centralObstruction: common.centralObstruction().val(),
		gratingFreq: common.gratingFreq().val(),
		gratingROCOffset: common.gratingROCOffset().val(),
		userParabolicCorrection: common.userParabolicCorrection().val(),
		invertBands: common.invertBands()[common.yes].checked,
		thinBands: common.thinBands()[common.yes].checked,
		RonchiGrid: common.RonchiGrid()[common.yes].checked,
		MLToleranceEnvelope: common.MLToleranceEnvelope().val(),
		RonchiBandsLeftRight: common.RonchiBandsLeftRight().val(),
		circularZonalRulerCount: common.circularZonalRulerCount().val(),
		pastedImageTransparency: common.pastedImageTransparency().val(),
		pastedImageOffsetX: common.pastedImageOffsetX().val(),
		pastedImageOffsetY: common.pastedImageOffsetY().val(),
		rotateImageDeg: common.rotateImageDeg().val(),
		pastedImageName: common.pastedImageName().val(),
		showBullseyeZones: common.showBullseyeZones()[common.yes].checked,
		zonalCorrectionTable: zonalCorrectionTable,
		UOM: common.UOMVal(),
		includeParabCorr: common.includeParabCorr()
	};

	localStorage.setItem(getLocalStorageName(), JSON.stringify(dataToSave));
};

MLB.ronchi.noDataFound = (localStorageName) => alert('no data under ' + localStorageName);

MLB.ronchi.getData = () => {
	var common = MLB.ronchi.common,
		zonalErrorCount = common.zonalErrorCount,
		getLocalStorageName = MLB.ronchi.getLocalStorageName,
		localStorageName = getLocalStorageName(),
		data = localStorage.getItem(localStorageName),
		setNameIndexedElementValue = MLB.ronchi.setNameIndexedElementValue,
		parsedData,
		ix,
		row,
		deleteImage = MLB.ronchi.deleteImage;

	if (data === null) {
		return false;
	}

	parsedData = JSON.parse(data);

	// imperial for backwards compatibility
	if (parsedData.UOM === common.inchesLit || parsedData.UOM === 'imperial') {
		common.UOM()[common.inches].checked = true;
		common.gratingROCOffset().attr('step', common.gratingROCOffsetChangeInches);
		common.sliderROCOffset().attr({min: -common.sliderROCOffsetMinMaxInches, max: common.sliderROCOffsetMinMaxInches, step: common.gratingROCOffsetChangeInches});
	} else if (parsedData.UOM === common.mmLit) {
		common.UOM()[common.mm].checked = true;
		common.gratingROCOffset().attr('step', common.gratingROCOffsetChangeMM);
		common.sliderROCOffset().attr({min: -common.sliderROCOffsetMinMaxMM, max: common.sliderROCOffsetMinMaxMM, step: common.gratingROCOffsetChangeMM});
	} else {
		alert('bad uom value of ' + parsedData.UOM + ' in getData()');
	}

	common.mirrorDia().val(parsedData.mirrorDia);
	common.UIMirrorDia = +parsedData.mirrorDia;

	common.radiusOfCurvature().val(parsedData.radiusOfCurvature);
	common.UIRadiusOfCurvature = +parsedData.radiusOfCurvature;

	common.focalLength().val(parsedData.focalLength);
	common.focalRatio().val(parsedData.focalRatio);
	common.centralObstruction().val(parsedData.centralObstruction);
	common.gratingFreq().val(parsedData.gratingFreq);
	common.gratingROCOffset().val(parsedData.gratingROCOffset);
	common.sliderROCOffset().val(parsedData.gratingROCOffset);

	common.userParabolicCorrection().val(parsedData.userParabolicCorrection);
	common.sliderParabolicCorrection().val(parsedData.userParabolicCorrection);

	common.invertBands()[common.yes].checked = parsedData.invertBands;
	common.invertBands()[common.no].checked = !parsedData.invertBands;

	common.thinBands()[common.yes].checked = parsedData.thinBands;
	common.thinBands()[common.no].checked = !parsedData.thinBands;

	common.RonchiGrid()[common.yes].checked = parsedData.RonchiGrid;
	common.RonchiGrid()[common.no].checked = !parsedData.RonchiGrid;

	common.MLToleranceEnvelope().val(parsedData.MLToleranceEnvelope);
	common.wavefrontError().val(parsedData.MLToleranceEnvelope / 7);
	common.RonchiBandsLeftRight().val(parsedData.RonchiBandsLeftRight);
	common.sliderRonchiBandsLeftRight().val(parsedData.RonchiBandsLeftRight);

	common.circularZonalRulerCount().val(parsedData.circularZonalRulerCount);

	common.pastedImageTransparency().val(parsedData.pastedImageTransparency);
	common.pastedImageOffsetX().val(parsedData.pastedImageOffsetX);
	common.pastedImageOffsetY().val(parsedData.pastedImageOffsetY);

	// since there's no image, reset rotation angle to 0
	//common.rotateImageDeg().val(parsedData.rotateImageDeg);
	common.rotateImageDeg().val(0);

	common.pastedImageName().val(parsedData.pastedImageName);

	common.showBullseyeZones()[common.yes].checked = parsedData.showBullseyeZones;
	common.showBullseyeZones()[common.no].checked = !parsedData.showBullseyeZones;

	common.btnIncludeParabCorr()[common.yes].checked = parsedData.includeParabCorr;
	common.btnIncludeParabCorr()[common.no].checked = !parsedData.includeParabCorr;

	for (ix = 0; ix <= zonalErrorCount; ix++) {
		row = parsedData.zonalCorrectionTable[ix];
		setNameIndexedElementValue(common.zoneIdLit, ix, row.zone);
		setNameIndexedElementValue(common.zoneCorrectionIdLit, ix, row.correctionFactor);
		setNameIndexedElementValue(common.ZonalReadingUserIdLit, ix, row.zonalReading);
	}

	// delete old image if present
	deleteImage();

	return true;
};

MLB.ronchi.saveCorrections = () => {
	var common = MLB.ronchi.common,
		zonalErrorCount = common.zonalErrorCount,
		getNameIndexedElementValue = MLB.ronchi.getNameIndexedElementValue,
		ix,
		zone,
		correction,
		savedCorrections = [];

	for (ix = 0; ix <= zonalErrorCount; ix++) {
		zone = parseFloat(getNameIndexedElementValue(common.zoneIdLit, ix));
		correction = parseFloat(getNameIndexedElementValue(common.zoneCorrectionIdLit, ix));
		savedCorrections.push({zone: zone, correctionFactor: correction});
	}
	common.savedCorrections = savedCorrections;
};

MLB.ronchi.restoreCorrections = () => {
	var common = MLB.ronchi.common,
		zonalErrorCount = common.zonalErrorCount,
		savedCorrections = common.savedCorrections,
		setNameIndexedElementValue = MLB.ronchi.setNameIndexedElementValue,
		ix;

	if (savedCorrections.length > 0) {
		for (ix = 0; ix <= zonalErrorCount; ix++) {
			if (!isNaN(savedCorrections[ix].zone)) {
				setNameIndexedElementValue(common.zoneIdLit, ix, savedCorrections[ix].zone);
				setNameIndexedElementValue(common.zoneCorrectionIdLit, ix, savedCorrections[ix].correctionFactor);
			}
		}
	} else {
		alert(common.noSavedCorrectionsMsg);
	}
};

// zone can range from 0 to 1: comes from user defined userZonalCorrections per zones
MLB.ronchi.getInterpolatedCorrection = (userZonalCorrections, zone) => {
	var common = MLB.ronchi.common,
		zoneIx = common.zoneIx,
		correctionIx = common.correctionIx,
		userZonalCorrectionsLength = userZonalCorrections.length,
		px,
		correction,
		zoneA,
		zoneB,
		contactA,
		contactB;

	if (userZonalCorrectionsLength === 0) {
		return 1;
	}

	// find userZonalCorrections[] element that fits zone
	for (px = 0; px < userZonalCorrectionsLength; px++) {
		if (userZonalCorrections[px][zoneIx] >= zone) {
			break;
		}
	}
	// interpolate for correction
	if (px === 0) { // initial value in table
		correction = userZonalCorrections[px][correctionIx];
	} else if (px === userZonalCorrectionsLength) { // beyond table so use last correction
		correction = userZonalCorrections[userZonalCorrectionsLength - 1][correctionIx];
	} else { // interpolate between 2 values
		zoneA = userZonalCorrections[px - 1][zoneIx];
		zoneB = userZonalCorrections[px][zoneIx];
		contactA = userZonalCorrections[px - 1][correctionIx];
		contactB = userZonalCorrections[px][correctionIx];
		correction = contactA + (contactB - contactA) * (zone - zoneA) / (zoneB - zoneA);
	}
	return correction;
};

MLB.ronchi.buildZoneAndCorrectionTable = () => {
	var common = MLB.ronchi.common,
		zonalErrorCount = common.zonalErrorCount,
		ix,
		htmlStr;

	for (ix = 0; ix <= zonalErrorCount; ix++) {
		htmlStr = '<tr>\r\n'
				+ '<td> <input class="inputText" ' + common.zoneWithQuoteLit + ix + '" onfocus="select();" type="number" step="0.1" min="0" max="1"> \r\n'
				+ '<td> <input class="inputText" ' + common.zoneCorrectionWithQuoteLit + ix + '" onfocus="select();" type="number" step="0.05"> \r\n'
				+ '<td> <label class="constantWidthLabelWide" ' + common.MLToleranceWithQuoteLit + ix + '"  for=""></label>'
				+ '&emsp;'
				+ '<td> <label class="constantWidthLabelNarrow" ' + common.ZonalReadingLowWithQuoteLit + ix + '"  for=""></label>'
				+ '<td> <input class="inputText" ' + common.ZonalReadingUserWithQuoteLit + ix + '" onfocus="select();" type="number" step="0.05"> \r\n'
				+ '<td> <label class="constantWidthLabelNarrow" ' + common.ZonalReadingHighWithQuoteLit + ix + '"  for=""></label>'
		;
		common.zonalCorrectionTableBody().append(htmlStr);
	}
};

MLB.ronchi.sortZonalCorrectionTableByZone = () => {
	var common = MLB.ronchi.common,
		zoneIx = common.zoneIx,
		correctionIx = common.correctionIx,
		zonalErrorCount = common.zonalErrorCount,
		getNameIndexedElementValue = MLB.ronchi.getNameIndexedElementValue,
		setNameIndexedElementValue = MLB.ronchi.setNameIndexedElementValue,
		userZonalCorrections = [],
		sortedUserZonalCorrections,
		ix,
		zone,
		correction,
		val;

	for (ix = 0; ix <= zonalErrorCount; ix++) {
		zone = parseFloat(getNameIndexedElementValue(common.zoneIdLit, ix));
		correction = parseFloat(getNameIndexedElementValue(common.zoneCorrectionIdLit, ix));
		userZonalCorrections.push([zone, correction]);
	}
	sortedUserZonalCorrections = userZonalCorrections.sort((a, b) => {
		if (isNaN(a[0])) {
			return 1;
		}
		if (isNaN(b[0])) {
			return -1;
		}
		return a[0] - b[0];
	});

	for (ix = 0; ix <= zonalErrorCount; ix++) {
		val = sortedUserZonalCorrections[ix][zoneIx];
		if (isNaN(val)) {
			val = '';
		}
		setNameIndexedElementValue(common.zoneIdLit, ix, val);

		val = sortedUserZonalCorrections[ix][correctionIx];
		if (isNaN(val)) {
			val = '';
		}
		setNameIndexedElementValue(common.zoneCorrectionIdLit, ix, val);
	}
};

// remove correction and check if zone is not a number
MLB.ronchi.cleanupZonalCorrectionTable = () => {
	var common = MLB.ronchi.common,
		zonalErrorCount = common.zonalErrorCount,
		getNameIndexedElementValue = MLB.ronchi.getNameIndexedElementValue,
		setNameIndexedElementValue = MLB.ronchi.setNameIndexedElementValue,
		ix,
		zone;

	for (ix = 0; ix <= zonalErrorCount; ix++) {
		zone = parseFloat(getNameIndexedElementValue(common.zoneIdLit, ix));
		if (isNaN(zone)) {
			setNameIndexedElementValue(common.zoneCorrectionIdLit, ix, '');
		}
	}
};

MLB.ronchi.copyBandPositionsToErrorTableSetCorrectionsToOne = () => {
	var common = MLB.ronchi.common,
		roundToDecimal = MLB.sharedLib.roundToDecimal,
		zonalErrorCount = common.zonalErrorCount,
		mirrorDia = common.UIMirrorDia,
		mirrorRadius = mirrorDia / 2,
		setNameIndexedElementValue = MLB.ronchi.setNameIndexedElementValue,
		setIdIndexedLabelValue = MLB.ronchi.setIdIndexedLabelValue,
		invertBands = common.invertBands()[common.yes].checked,
		ix,
		RonchiBandsLength = common.RonchiBands.length,
		tapeIx,
		bandVal,
		lastEntryDone = false;

	ix = 0;
	tapeIx = 0;
	if (invertBands) {
		// include 0, which is missing when invertBands
		setNameIndexedElementValue(common.zoneIdLit, ix, 0);
		setNameIndexedElementValue(common.zoneCorrectionIdLit, ix, 1);
		ix++;
	}
	for ( ; ix <= zonalErrorCount; ix++, tapeIx++) {
		if (tapeIx < RonchiBandsLength) {
			bandVal = roundToDecimal(common.RonchiBands[tapeIx] / mirrorRadius, common.tapeBandDecimalPrecision);

			setNameIndexedElementValue(common.zoneIdLit, ix, bandVal);
			setNameIndexedElementValue(common.zoneCorrectionIdLit, ix, 1);
		} else {
			if (lastEntryDone) {
				setNameIndexedElementValue(common.zoneIdLit, ix, '');
				setNameIndexedElementValue(common.zoneCorrectionIdLit, ix, '');
				setNameIndexedElementValue(common.ZonalReadingUserIdLit, ix, '');
				setIdIndexedLabelValue(common.ZonalReadingLowIdLit, ix, '');
				setIdIndexedLabelValue(common.ZonalReadingHighIdLit, ix, '');
			} else {
				// set mirror's edge as final entry in table
				setNameIndexedElementValue(common.zoneIdLit, ix, 1);
				setNameIndexedElementValue(common.zoneCorrectionIdLit, ix, 1);
				lastEntryDone = true;
			}
		}
	}

	// finally, user zonalReading should be set to 0
	setNameIndexedElementValue(common.ZonalReadingUserIdLit, 0, '0');
};

MLB.ronchi.copyZonalRulerToErrorTable = () => {
	var common = MLB.ronchi.common,
		circularZonalRulerCount = common.circularZonalRulerCount().val(),
		zonalErrorCount = common.zonalErrorCount,
		setNameIndexedElementValue = MLB.ronchi.setNameIndexedElementValue,
		ix;

	for (ix = 0; ix <= circularZonalRulerCount; ix++) {
		setNameIndexedElementValue(common.zoneIdLit, ix, ix / circularZonalRulerCount);
		setNameIndexedElementValue(common.zoneCorrectionIdLit, ix, 1);
	}
	for ( ; ix <= zonalErrorCount; ix++) {
		setNameIndexedElementValue(common.zoneIdLit, ix, '');
		setNameIndexedElementValue(common.zoneCorrectionIdLit, ix, '');
	}
};

MLB.ronchi.copyTenZonesToErrorTable = () => {
	var common = MLB.ronchi.common,
		zonalErrorCount = common.zonalErrorCount,
		setNameIndexedElementValue = MLB.ronchi.setNameIndexedElementValue,
		ix;

	for (ix = 0; ix <= zonalErrorCount; ix++) {
		setNameIndexedElementValue(common.zoneIdLit, ix, ix / 10);
		setNameIndexedElementValue(common.zoneCorrectionIdLit, ix, 1);
	}
};

MLB.ronchi.resetCorrectionFactors = () => {
	var common = MLB.ronchi.common,
		zonalErrorCount = common.zonalErrorCount,
		getNameIndexedElementValue = MLB.ronchi.getNameIndexedElementValue,
		setNameIndexedElementValue = MLB.ronchi.setNameIndexedElementValue,
		userEnteredZone,
		ix;

	for (ix = 0; ix <= zonalErrorCount; ix++) {
		userEnteredZone = getNameIndexedElementValue(common.zoneIdLit, ix);
		if (userEnteredZone !== '' && !isNaN(Number(userEnteredZone))) {
			setNameIndexedElementValue(common.zoneCorrectionIdLit, ix, 1);
		} else {
			setNameIndexedElementValue(common.zoneCorrectionIdLit, ix, '');
		}
	}
};

// calculates then draws tolerance curves onto the RonchigramMatchCanvas;
// if showWork then displays tolerance curves on its own canvas
MLB.ronchi.buildAndDisplayMaxMLTolerancesForZonalErrorCount = (MLToleranceEnvelope = 1, zonalErrorCount = 10, showWork = true) => {
	var common = MLB.ronchi.common,
		calcMilliesLacroixTolerance = MLB.calcLib.calcMilliesLacroixTolerance,
		calcParabolicCorrectionForZone = MLB.calcLib.calcParabolicCorrectionForZone,
		mirrorDia = common.UIMirrorDia,
		radiusOfCurvature = +common.radiusOfCurvature().val(),
		getWavelengthLight = MLB.ronchi.getWavelengthLight,
		wavelengthLight = getWavelengthLight(),
		zone,
		MLTolerance,
		parabolicCorrectionForZone,
		correctionTolerance,
		maxZonalCorrectionsHigh = [],
		maxZonalCorrectionsLow = [],
		i,
		RonchigramSize = common.UIRonchigramSize,
		scalingFactor,
		ronchiCenter,
		point = MLB.sharedLib.point,
		buildAndDisplayMaxMLTolerancesForZonalErrorCountSubr = MLB.ronchi.buildAndDisplayMaxMLTolerancesForZonalErrorCountSubr,
		drawBandCenters = MLB.ronchi.drawBandCenters,
		RonchigramMatchContext = common.RonchigramMatchCanvas().getContext('2d');

	// zones center to edge, or 0 to 10 if zonalErrorCount=10
	for (i = 0; i <= zonalErrorCount; i++) {
		zone = i / zonalErrorCount;
		MLTolerance = calcMilliesLacroixTolerance(wavelengthLight, mirrorDia, radiusOfCurvature, zone);
		parabolicCorrectionForZone = calcParabolicCorrectionForZone(mirrorDia, radiusOfCurvature, zone);
		correctionTolerance = MLTolerance / parabolicCorrectionForZone;
		// correctionTolerance is calculated for 1/4th wavefront; adjust up or down per MLToleranceEnvelope; +1 so that a perfect zone is 1.000, not 0.000
		maxZonalCorrectionsHigh.push([zone, 1 + MLToleranceEnvelope * correctionTolerance]);
		maxZonalCorrectionsLow.push([zone, 1 - MLToleranceEnvelope * correctionTolerance]);
	}

	scalingFactor = RonchigramSize / mirrorDia;
	ronchiCenter = point(RonchigramSize / 2, RonchigramSize / 2);
	RonchigramMatchContext.strokeStyle = common.redColor;

	buildAndDisplayMaxMLTolerancesForZonalErrorCountSubr(scalingFactor, ronchiCenter, common.RonchigramMLTolerancesHighContext, RonchigramMatchContext, maxZonalCorrectionsHigh);
	buildAndDisplayMaxMLTolerancesForZonalErrorCountSubr(scalingFactor, ronchiCenter, common.RonchigramMLTolerancesLowContext, RonchigramMatchContext, maxZonalCorrectionsLow);

	if (showWork) {
		common.RonchigramMLTolerancesDiv().show();
		common.RonchigramMLTolerancesCombinedContext.strokeStyle = common.redColor;
		drawBandCenters(common.RonchigramMLTolerancesHighContext, common.RonchigramMLTolerancesCombinedContext);
		drawBandCenters(common.RonchigramMLTolerancesLowContext, common.RonchigramMLTolerancesCombinedContext);
	} else {
		common.RonchigramMLTolerancesDiv().hide();
	}
};

MLB.ronchi.buildRonchigramMLTolerancesDivAndContexts = () => {
	var common = MLB.ronchi.common,
		RonchigramSize = common.UIRonchigramSize;

	common.RonchigramMLTolerancesDiv().hide();
	common.RonchigramMLTolerancesDiv().html("<canvas id='RonchigramMLTolerancesHighCanvas" + "' width='" + RonchigramSize + "' height='" + RonchigramSize + "'></canvas>");
	common.RonchigramMLTolerancesDiv().append("<canvas id='RonchigramMLTolerancesLowCanvas" + "' width='" + RonchigramSize + "' height='" + RonchigramSize + "'></canvas>");
	common.RonchigramMLTolerancesDiv().append("<canvas id='RonchigramMLTolerancesCombinedCanvas" + "' width='" + RonchigramSize + "' height='" + RonchigramSize + "'></canvas>");

	common.RonchigramMLTolerancesHighContext = common.RonchigramMLTolerancesHighCanvas().getContext("2d", {willReadFrequently: true});
	common.RonchigramMLTolerancesLowContext = common.RonchigramMLTolerancesLowCanvas().getContext("2d", {willReadFrequently: true});
	common.RonchigramMLTolerancesCombinedContext = common.RonchigramMLTolerancesCombinedCanvas().getContext("2d", {willReadFrequently: true});
};
/*
drawRonchigramOnCanvas() (returns nothing) calls calcRonchiBands() which returns [common.pixelArrayRight, common.pixelArrayLeft]
			common.pixelArrayRight, common.pixelArrayLeft used in adjustPixelArraysForInvertBandsAndGridOptions()
	calcRonchiBands() calls getInterpolatedCorrection(userZonalCorrections, zoneToInterpolateFor); also called by calcRonchiBandTransitions(), calcRonchigramDistortions()
				userZonalCorrections[] is {zone, correction}
drawRonchigramOnCanvas() also calls calcRonchiBandTransitions() and also calls adjustPixelArraysForInvertBandsAndGridOptions()
*/
MLB.ronchi.buildAndDisplayMaxMLTolerancesForZonalErrorCountSubr = (scalingFactor, ronchiCenter, RonchigramMLTolerancesContext, contextWrite, maxZonalCorrections) => {
	var common = MLB.ronchi.common,
		RonchigramSize = common.UIRonchigramSize,
		gratingFreq = +common.gratingFreq().val(),
		gratingROCOffset = +common.gratingROCOffset().val(),
		userParabolicCorrection = common.userParabolicCorrection().val(),
		RonchiBandsLeftRight = +common.RonchiBandsLeftRight().val(),
		calcRonchiBands = MLB.ronchi.calcRonchiBands,
		pixelArrayRight,
		pixelArrayLeft,
		imageData,
		adjustPixelArraysForInvertBandsAndGridOptions = MLB.ronchi.adjustPixelArraysForInvertBandsAndGridOptions,
		setImageDataToBackgroundBandColor = MLB.ronchi.setImageDataToBackgroundBandColor,
		setImagePixels = MLB.ronchi.setImagePixels,
		drawBandCenters = MLB.ronchi.drawBandCenters;

	[pixelArrayRight, pixelArrayLeft] = calcRonchiBands(gratingFreq, gratingROCOffset, scalingFactor, userParabolicCorrection, RonchiBandsLeftRight, maxZonalCorrections);
	adjustPixelArraysForInvertBandsAndGridOptions(pixelArrayRight, pixelArrayLeft);
	imageData = RonchigramMLTolerancesContext.createImageData(RonchigramSize, RonchigramSize);
	setImageDataToBackgroundBandColor(imageData, RonchigramSize, RonchigramSize);
	setImagePixels(imageData, ronchiCenter, RonchiBandsLeftRight, pixelArrayRight, pixelArrayLeft);
	RonchigramMLTolerancesContext.putImageData(imageData, 0, 0);
	drawBandCenters(RonchigramMLTolerancesContext, contextWrite);
};

MLB.ronchi.processZonalErrors = () => {
	var common = MLB.ronchi.common,
		roundToDecimal = MLB.sharedLib.roundToDecimal,
		calcMilliesLacroixTolerance = MLB.calcLib.calcMilliesLacroixTolerance,
		calcParabolicCorrectionForZone = MLB.calcLib.calcParabolicCorrectionForZone,
		calcStrehlFromRMS_MahajanApproximation = MLB.calcLib.calcStrehlFromRMS_MahajanApproximation,
		getNameIndexedElementValue = MLB.ronchi.getNameIndexedElementValue,
		setNameIndexedElementValue = MLB.ronchi.setNameIndexedElementValue,
		setIdIndexedLabelValue = MLB.ronchi.setIdIndexedLabelValue,
		setIdIndexedLabelBackground = MLB.ronchi.setIdIndexedLabelBackground,
		mirrorDia = common.UIMirrorDia,
		radiusOfCurvature = +common.radiusOfCurvature().val(),
		userParabolicCorrection = +common.userParabolicCorrection().val(),
		includeParabCorr = common.includeParabCorr(),
		calcWaveErrorForZone = MLB.ronchi.calcWaveErrorForZone,
		calcSaveWaveErrorResults = MLB.ronchi.calcSaveWaveErrorResults,
		getWavelengthLight = MLB.ronchi.getWavelengthLight,
		wavelengthLight = getWavelengthLight(),
		zonalErrorCount = common.zonalErrorCount,
		ix,
		zone,
		userEnteredZonalCorrection,
		zoneIsANumber,
		userEnteredZonalCorrectionIsANumber,
		MLTolerance,
		MLToleranceDecimalPrecision,
		MLTolerancePeakValley,
		MLToleranceHighestPeakValley = 0,
		MLToleranceLowestPeakValley = 0,
		zoneResultBackgroundColor,
		parabolicCorrectionForZone,
		correctionTolerance,
		displayToleranceStr,
		netCorrection,
		userZonalCorrections = [],
		MLTolerances = [],
		correctionToToleranceRatio,
		userAdjustedParabolicCorrection,
		tornadoHigh,
		tornadoLow,
		userZonalReading,
		existingUserZonalReading,
		zoneZeroFound,
		zoneOneFound,
		waveErrors = [],
		waveErrorResults,
		Strehl;

	// builds userZonalCorrections[] and MLTolerances[]
	for (ix = 0; ix <= zonalErrorCount; ix++) {
		// get the zone and user entered zonal correction
		zone = (getNameIndexedElementValue(common.zoneIdLit, ix));
		zoneIsANumber = zone.trim() != '' && !isNaN(Number(zone));

		userEnteredZonalCorrection = getNameIndexedElementValue(common.zoneCorrectionIdLit, ix);
		userEnteredZonalCorrectionIsANumber = userEnteredZonalCorrection.trim() != '' && !isNaN(Number(userEnteredZonalCorrection));

		existingUserZonalReading = getNameIndexedElementValue(common.ZonalReadingUserIdLit, ix);

		// if either number is invalid, then clear out the ML results, bail and continue on to the next zone
		if (!zoneIsANumber || !userEnteredZonalCorrectionIsANumber) {
			setIdIndexedLabelValue(common.MLToleranceIdLit, ix, '');
			continue;
		}

		MLTolerance = calcMilliesLacroixTolerance(wavelengthLight, mirrorDia, radiusOfCurvature, zone);
		parabolicCorrectionForZone = calcParabolicCorrectionForZone(mirrorDia, radiusOfCurvature, zone);
		correctionTolerance = MLTolerance / parabolicCorrectionForZone;

		if (Math.abs(correctionTolerance) < 10) {
			MLToleranceDecimalPrecision = common.MLToleranceDecimalPrecision;
		} else {
			MLToleranceDecimalPrecision = common.MLToleranceDecimalPrecision - 1;
		}
		if (MLTolerance === Infinity) {
			displayToleranceStr = Infinity;
		} else {
		displayToleranceStr = roundToDecimal(1 - correctionTolerance, MLToleranceDecimalPrecision)
				+ ' to '
				+ roundToDecimal(1 + correctionTolerance, MLToleranceDecimalPrecision);
		}

		// peak to valley ML tolerance (for each zone)
		netCorrection = userEnteredZonalCorrection - 1;
		MLTolerancePeakValley = netCorrection / correctionTolerance;
		// display the calculated tolerance
		setIdIndexedLabelValue(common.MLToleranceIdLit, ix, displayToleranceStr);
		// calc for total ML PV
		if (MLTolerancePeakValley > MLToleranceHighestPeakValley) {
			MLToleranceHighestPeakValley = MLTolerancePeakValley;
		}
		if (MLTolerancePeakValley < MLToleranceLowestPeakValley) {
			MLToleranceLowestPeakValley = MLTolerancePeakValley;
		}

		// display the result
		if (MLTolerancePeakValley > 1 || MLTolerancePeakValley < -1) {
			zoneResultBackgroundColor = common.badColor;
		} else {
			zoneResultBackgroundColor = common.goodColor;
		}
		setIdIndexedLabelBackground(common.MLToleranceIdLit, ix, zoneResultBackgroundColor);

		// userZonalCorrections array for the Ronchigram display: build here for speed since we already have the values
		if (+zone === 0) {
			zoneZeroFound = true;
		}
		if (+zone === 1) {
			zoneOneFound = true;
		}
		userZonalCorrections.push([+zone, +userEnteredZonalCorrection]);

		// save for ML tolerances graphing and analysis later
		// see mirror math.xlsx

		correctionToToleranceRatio = netCorrection / correctionTolerance;
		// comparing to MLTolerance will give percentage above/below the ML tornado tolerance on zone 0.7: here light ray is at the high point of the ML tornado tolerance curve
		userAdjustedParabolicCorrection =  parabolicCorrectionForZone * netCorrection;
		tornadoHigh = parabolicCorrectionForZone + MLTolerance;
		tornadoLow = parabolicCorrectionForZone - MLTolerance;
		userZonalReading = (tornadoHigh + tornadoLow) / 2 + userAdjustedParabolicCorrection;

		// display the zonal readings; the center zone is a special case (has no bounds, zonalReading should be set to zero unless previously altered by user)
		if (ix === 0) {
			setIdIndexedLabelValue(common.ZonalReadingLowIdLit, ix, -1 / 0);
			setIdIndexedLabelValue(common.ZonalReadingHighIdLit, ix, 1 / 0);
			if (existingUserZonalReading === '') {
				setNameIndexedElementValue(common.ZonalReadingUserIdLit, ix, '0');
			}
		} else {
			setIdIndexedLabelValue(common.ZonalReadingLowIdLit, ix, roundToDecimal(tornadoLow, common.zonalReadingDisplayPrecision));
			setIdIndexedLabelValue(common.ZonalReadingHighIdLit, ix, roundToDecimal(tornadoHigh, common.zonalReadingDisplayPrecision));
			setNameIndexedElementValue(common.ZonalReadingUserIdLit, ix, roundToDecimal(userZonalReading, common.zonalReadingDisplayPrecision));
		}

		/* for example, 12F5, 100 gratingFreq, with zone 0.75 set to zone 0.7 and max allowable correction of 1.104 entered:
			MLTolerance: 0.007668571428571428                        (allowed error for this zone per ML math: light ray must geometrically pass within Airy Disk)
			correctionToToleranceRatio: 0.9967958271236965
			correctionTolerance: 0.10433430515063172                 (allowedError/parabolization=allowedZonalSlopeErrors Ronchi Calc)
			netCorrection: 0.10400000000000009                       (user entered 1.1, so netCorrection=1.1-1=0.1)
			parabolicCorrectionForZone: 0.07349999999999997          (per ML tornado math - see spreadsheet)
			tornadoHigh: 0.0811685714285714                          (per ML tornado math - see spreadsheet)
			tornadoLow: 0.06583142857142854                          (per ML tornado math - see spreadsheet)
			userAdjustedParabolicCorrection: 0.007644000000000003
			userZonalReading: 0.08114399999999997                    (ala Foucault zonal reading)
			zone: 0.7
		*/
		MLTolerances.push({
				zone: +zone,
				MLTolerance: MLTolerance,
				netCorrection: netCorrection,
				correctionTolerance: correctionTolerance,
				correctionToToleranceRatio: correctionToToleranceRatio,
				parabolicCorrectionForZone: parabolicCorrectionForZone,
				userAdjustedParabolicCorrection: userAdjustedParabolicCorrection,
				tornadoHigh: tornadoHigh,
				tornadoLow: tornadoLow,
				userZonalReading: userZonalReading
		});

		// wave error: waveErrors array added to by this function
		// note that zone needs to be turned into a number
		calcWaveErrorForZone(+zone, includeParabCorr, userParabolicCorrection, userEnteredZonalCorrection, waveErrors);
	}
	MLTolerances.sort((a, b) => a.zone - b.zone);

	// supply default values for userZonalCorrections if necessary
	if (!zoneZeroFound) {
		userZonalCorrections.push([0, 1]);
	}
	if (!zoneOneFound) {
		userZonalCorrections.push([1, 1]);
	}

	// adjust center wave error to that of the first zone, otherwise the center zone's error will always be zero (correctionTolerance is infinite)
	// waveErrors array is: zone, error
	if (waveErrors.length) {
		waveErrors[0].error = waveErrors[1].error;
	}

	// wave errors: PV and RMS
	waveErrorResults = calcSaveWaveErrorResults(waveErrors);
	Strehl = calcStrehlFromRMS_MahajanApproximation(waveErrorResults.rms);
	common.waveErrorsLabel().html('Peak-valley wavefront = '
			+ roundToDecimal(waveErrorResults.PV, common.wavesDecimalPrecision)
			+ ', RMS = '
			+ roundToDecimal(waveErrorResults.rms, common.wavesDecimalPrecision)
			+ '<br>Strehl = '
			+ roundToDecimal(Strehl, common.wavesDecimalPrecision)
			// no ending period as it creates confusion with the decimal point
	);

	// save values for use elsewhere
	common.userZonalCorrections = userZonalCorrections.sort();
	common.MLTolerances = MLTolerances;
};

MLB.ronchi.calcSaveWaveErrorResults = waveErrors => {
	var common = MLB.ronchi.common,
		waveErrorsWhereLowestIsZero = [],
		lowestWaveError = 0,
		highestWaveError = 0,
		rangeWaveError,
		rmsCount = 0,
		rms = 0;

	waveErrors.forEach(we => {
		if (we.error > highestWaveError) {
			highestWaveError = we.error;
		}
		if (we.error < lowestWaveError) {
			lowestWaveError = we.error;
		}
		rmsCount += we.zone * we.zone;
		rms += we.error * we.error * we.zone * we.zone;
	});

	rangeWaveError = highestWaveError - lowestWaveError;
	waveErrors.forEach(we => {
		// this way for drawing the polygon in the zonal errors side view
		waveErrorsWhereLowestIsZero.push({zone: we.zone, error: we.error - lowestWaveError});
	});

	common.waveErrors = waveErrors;
	common.waveErrorsWhereLowestIsZero = waveErrorsWhereLowestIsZero;
	common.rangeWaveError = rangeWaveError;

	return {
		PV: highestWaveError - lowestWaveError,
		rms: Math.sqrt(rms / rmsCount)
	};
};

// idea here is that if the difference between spherical and parabolic is 'x' waves, and the user sets the zonal error to half that, then the wavefront error for the zone is x/2
// eg, if parabolic correction is 2 waves and the mirror looks to be half parabolized, then the wave error for the zone is 1 wave
MLB.ronchi.calcWaveErrorForZone = (zone, includeParabCorr, userParabolicCorrection, userEnteredZonalCorrection, waveErrors) => {
	var common = MLB.ronchi.common,
		mirrorDia = common.UIMirrorDia,
		mirrorDiaInches,
		zonalDia,
		radiusOfCurvature = common.UIRadiusOfCurvature,
		zonalFocalRatio,
		calcWavefrontErrorForSphericalMirror = MLB.calcLib.calcWavefrontErrorForSphericalMirror,
		calcError,
		adjustedError;

	// zone 0, the mirror's center, has no parabolic correction, ie, the mirror's center defines the RoC
	if (zone === 0) {
		waveErrors.push({
			zone: 0,
			error: 0
		});
		return;
	}

 	if (common.mmSelected()) {
		mirrorDiaInches = mirrorDia / 25.4;
	} else {
		mirrorDiaInches = mirrorDia;
	}
	zonalDia = zone * mirrorDiaInches;
	zonalFocalRatio = radiusOfCurvature / mirrorDia / 2 / zone;

	calcError = calcWavefrontErrorForSphericalMirror(zonalDia, zonalFocalRatio);
	adjustedError = calcError * (1 - userEnteredZonalCorrection);
	if (includeParabCorr) {
		adjustedError -= calcError * (1 - userParabolicCorrection);
	}

	waveErrors.push({
		zone: zone,
		error: adjustedError
	});
};

MLB.ronchi.MLErrorsGraphStrategy = () => {
	var common = MLB.ronchi.common,
		drawMLErrorsGraphNormalized = MLB.ronchi.drawMLErrorsGraphNormalized,
		drawMLErrorsGraphTornado = MLB.ronchi.drawMLErrorsGraphTornado;

	switch (common.drawMLErrorsStrategy) {
		case common.drawMLErrorsNormalizedLit:
			drawMLErrorsGraphNormalized();
			break;
		case common.drawMLErrorsTornadoLit:
			drawMLErrorsGraphTornado();
			break;
		default:
			alert(common.noStrategyMsg);
	}
};

MLB.ronchi.drawMLErrorsGraphTornado = () => {
	var common = MLB.ronchi.common,
		zoneIx = common.zoneIx,
		userZonalCorrections = common.userZonalCorrections,
		MLTolerances = common.MLTolerances,
		buildCanvasElement = MLB.sharedLib.buildCanvasElement,
		fillRect = MLB.sharedLib.fillRect,
		rect = MLB.sharedLib.rect,
		drawLine = MLB.sharedLib.drawLine,
		point = MLB.sharedLib.point,
		drawSmoothCurve = MLB.sharedLib.drawSmoothCurve,
		drawDots = MLB.sharedLib.drawDots,
		canvasWidth = common.UI_MLErrorsGraphSize,
		canvasHeight = canvasWidth * common.graphZonesHeightToWidthRatio,
		canvas,
		context,
		userZonalCorrectionsXs = [],
		verticalScalingFactor,
		tornadoHigh,
		maxTop,
		maxBottom,
		range,
		points = [],
		calcAndDisplayMLAnalysis = MLB.ronchi.calcAndDisplayMLAnalysis,
		getNameIndexedElementValue = MLB.ronchi.getNameIndexedElementValue,
		userZonalReadingForCenterZone;

	common.MLErrorsViewDiv().append(buildCanvasElement(common.MLErrorsViewLit, canvasWidth, canvasHeight));
	canvas = common.MLErrorsViewID();
	context = canvas.getContext('2d', {willReadFrequently: true});
	context.fillStyle = common.redColor;
	context.font = common.fontSize + common.fontLit;
	fillRect(context, "white", rect(0, 0, canvasWidth, canvasHeight));

	// draw vertical zonal rulers
	userZonalCorrections.forEach(zc => {
		var x = zc[zoneIx] * canvasWidth;

		drawLine(context, common.redColor, common.rulerThickness, point(x, 0), point(x, canvasHeight));
		userZonalCorrectionsXs.push(x);
	});

	// starting maxTop is the top tornado of the edge zone
	maxTop = MLTolerances[MLTolerances.length - 1].tornadoHigh;
	// check to see if the 1st zone's top tornado is higher still
	tornadoHigh = MLTolerances[1].tornadoHigh;
	if (tornadoHigh !== Infinity && tornadoHigh > maxTop) {
		maxTop = tornadoHigh;
	}
	MLTolerances.forEach((ML) => {
		if (ML.userZonalReading > maxTop) {
			maxTop = ML.userZonalReading;
		}
	});
	// make maxBottom zero if MLTolerances[1].tornadoLow > 0
	maxBottom = MLTolerances[1].tornadoLow > 0
			? 0
			: MLTolerances[1].tornadoLow;
	MLTolerances.forEach((ML) => {
		if (ML.userZonalReading < maxBottom) {
			maxBottom = ML.userZonalReading;
		}
	});
	range = maxTop - maxBottom;
	verticalScalingFactor = canvasHeight / range;

	userZonalReadingForCenterZone = parseFloat(getNameIndexedElementValue(common.ZonalReadingUserIdLit, 0));
	// now that range and verticalScalingFactor is set, build the points array for drawSmoothCurve()
	MLTolerances.forEach((ML, ix) => {
		// use user entered zonal reading for mirror's center since calculated value is NaN
		if (ix === 0 ) {
			points.push({x: 0,
						 y: canvasHeight - (userZonalReadingForCenterZone - maxBottom) * verticalScalingFactor});
		} else {
			points.push({x: userZonalCorrectionsXs[ix],
						 y: canvasHeight - (ML.userZonalReading - maxBottom) * verticalScalingFactor});
		}
	});
	// draw userZonalReading curve
	context.strokeStyle = common.blueColor;
	drawSmoothCurve(context, points, common.curveTension);
	drawDots(context, points, 2, common.blueColor);

	// draw tolerance curves
	context.strokeStyle = common.redColor;
	points = [];
	MLTolerances.forEach((ML, ix) => {
		if (ix === 0 ) {
			return;
		}
		points.push({x: userZonalCorrectionsXs[ix],
					 y: canvasHeight - (ML.tornadoHigh - maxBottom) * verticalScalingFactor});
	});
	drawSmoothCurve(context, points, common.curveTension);
	points = [];
	MLTolerances.forEach((ML, ix) => {
		if (ix === 0 ) {
			return;
		}
		points.push({x: userZonalCorrectionsXs[ix],
					 y: canvasHeight - (ML.tornadoLow - maxBottom) * verticalScalingFactor});
	});
	drawSmoothCurve(context, points, common.curveTension);

	// write labels
	context.fillText('mirror center', 5, common.fontSize);
	context.fillText('mirror edge', canvasWidth - 90, canvasHeight - 4);

	calcAndDisplayMLAnalysis();
};

MLB.ronchi.drawMLErrorsGraphNormalized = () => {
	var common = MLB.ronchi.common,
		zoneIx = common.zoneIx,
		userZonalCorrections = common.userZonalCorrections,
		MLTolerances = common.MLTolerances,
		buildCanvasElement = MLB.sharedLib.buildCanvasElement,
		fillRect = MLB.sharedLib.fillRect,
		rect = MLB.sharedLib.rect,
		drawLine = MLB.sharedLib.drawLine,
		point = MLB.sharedLib.point,
		drawSmoothCurve = MLB.sharedLib.drawSmoothCurve,
		drawDots = MLB.sharedLib.drawDots,
		canvasWidth = common.UI_MLErrorsGraphSize,
		canvasHeight = canvasWidth * common.graphZonesHeightToWidthRatio,
		canvasHeightMidPt = canvasHeight / 2,
		canvas,
		context,
		userZonalCorrectionsXs = [],
		verticalScalingFactor,
		maxHeight = 0,
		points = [],
		calcAndDisplayMLAnalysis = MLB.ronchi.calcAndDisplayMLAnalysis;

	common.MLErrorsViewDiv().append(buildCanvasElement(common.MLErrorsViewLit, canvasWidth, canvasHeight));
	canvas = common.MLErrorsViewID();
	context = canvas.getContext('2d', {willReadFrequently: true});
	context.fillStyle = common.redColor;
	context.font = common.fontSize + common.fontLit;
	fillRect(context, "white", rect(0, 0, canvasWidth, canvasHeight));

	// draw vertical zonal rulers
	userZonalCorrections.forEach(zc => {
		var x = zc[zoneIx] * canvasWidth;

		drawLine(context, common.redColor, common.rulerThickness, point(x, 0), point(x, canvasHeight));
		userZonalCorrectionsXs.push(x);
	});

	// get maxHeight for scaling
	MLTolerances.forEach((ML, ix) => {
		if (ix === 0) {
			return;
		}
		if (ML.MLTolerance > maxHeight) {
			maxHeight = ML.MLTolerance;
		}
		if (Math.abs(ML.userAdjustedParabolicCorrection) > maxHeight) {
			maxHeight = Math.abs(ML.userAdjustedParabolicCorrection);
		}
	});
	verticalScalingFactor = canvasHeightMidPt / maxHeight;
	// now that maxHeight and verticalScalingFactor is set, build the points array for drawSmoothCurve()
	MLTolerances.forEach((ML, ix) => {
		if (ix === 0) {
			return;
		}
		points.push({x: userZonalCorrectionsXs[ix],
					 y: canvasHeightMidPt - ML.MLTolerance * verticalScalingFactor});
	});
	// draw top tolerance curve
	drawSmoothCurve(context, points, common.curveTension);
	drawDots(context, points, 2, common.redColor);
	// adjust points for bottom tolerance curve
	points.forEach(p => {
		p.y = canvasHeight - p.y;
	});
	// draw bottom tolerance curve
	drawSmoothCurve(context, points, common.curveTension);
	drawDots(context, points, 2, common.redColor);

	// get the zonal corrections curve
	points = [];
	MLTolerances.forEach((ML, ix) => {
		if (ix === 0) {
			// center zone is undetermined
			return;
		}
		points.push({x: userZonalCorrectionsXs[ix],
					 y: canvasHeightMidPt - ML.userAdjustedParabolicCorrection * verticalScalingFactor});
	});
	// draw zonal corrections curve
	context.strokeStyle = common.blueColor;
	drawSmoothCurve(context, points, common.curveTension);
	drawDots(context, points, 2, common.blueColor);

	// write labels
	context.fillText('undercorrected', 20, common.fontSize * 5);
	context.fillText('overcorrected', 20, canvasHeight - common.fontSize * 4);
	context.fillText('mirror center', 5, canvasHeight);
	context.fillText('mirror edge', canvasWidth - 90, canvasHeight - 4);

	calcAndDisplayMLAnalysis();
};

MLB.ronchi.calcAndDisplayMLAnalysis = () => {
	var common = MLB.ronchi.common,
		roundToDecimal = MLB.sharedLib.roundToDecimal,
		MLTolerances = common.MLTolerances,
		setIdLabelBackground = MLB.ronchi.setIdLabelBackground,
		MLWarning = '',
		MLBackgroundColor,
		MLToleranceHighestPeakValley = 0,
		MLToleranceLowestPeakValley = 0,
		MLToleranceAbsPeakValley,
		MLPeakToValley;

	// calculate and display M-L values
	MLTolerances.forEach(ML => {
		if (ML.correctionToToleranceRatio > MLToleranceHighestPeakValley) {
			MLToleranceHighestPeakValley = ML.correctionToToleranceRatio;
		} else if (ML.correctionToToleranceRatio < MLToleranceLowestPeakValley) {
			MLToleranceLowestPeakValley = ML.correctionToToleranceRatio;
		}
	});
	MLToleranceAbsPeakValley = (MLToleranceHighestPeakValley - MLToleranceLowestPeakValley);
	// eg, if zones vary from -1 to 1, then that's ML PV of 1, if zones vary from 0 to 1 then that's ML PV of 0.5
	MLPeakToValley = MLToleranceAbsPeakValley / 2;

	if (MLPeakToValley > 1) {
		MLBackgroundColor = common.badColor;
		MLWarning = ' (exceeds tolerance)';
	} else if (MLPeakToValley > 0.5) {
		MLBackgroundColor = common.fairColor;
	} else {
		MLBackgroundColor = common.goodColor;
	}
	setIdLabelBackground(common.MLErrorsLabel(), MLBackgroundColor);
	common.MLErrorsLabel().html(roundToDecimal(MLPeakToValley, common.MLToleranceAbsDecimalPrecision) + MLWarning);
	common.MLPeakToValley = MLPeakToValley;
};

MLB.ronchi.godProcess = () => {
	var common = MLB.ronchi.common,
		processZonalErrors = MLB.ronchi.processZonalErrors,
		MLErrorsGraphStrategy = MLB.ronchi.MLErrorsGraphStrategy,
		plotRonchigramsCalcRonchiTape = MLB.ronchi.plotRonchigramsCalcRonchiTape,
		computeNullRonchigram = MLB.ronchi.computeNullRonchigram,
		computeAndDrawThinnedBands = MLB.ronchi.computeAndDrawThinnedBands,
		drawPostNullRonchigramInformation = MLB.ronchi.drawPostNullRonchigramInformation,
		drawPostRonchigramInformation = MLB.ronchi.drawPostRonchigramInformation;

	processZonalErrors();
	MLErrorsGraphStrategy();
	plotRonchigramsCalcRonchiTape();

	if (common.thinBands()[common.yes].checked) {
		computeAndDrawThinnedBands();
	} else {
		computeNullRonchigram();
	}

	drawPostNullRonchigramInformation();
	drawPostRonchigramInformation();
};

MLB.ronchi.convertFromUserZonalReadingToZoneCorrection = (ix2, value) => {
	var common = MLB.ronchi.common,
		roundToDecimal = MLB.sharedLib.roundToDecimal,
		setNameIndexedElementValue = MLB.ronchi.setNameIndexedElementValue,
		int = MLB.sharedLib.int,
		MLTolerances = common.MLTolerances,
		zonalCorrectionValue;

	// for the center zone use the next zone's parabolicCorrectionForZone since the center zone's parabolicCorrectionForZone is zero; round to nearest int since this is just a guess
	if (ix2 === 0) {
		zonalCorrectionValue = int(value / MLTolerances[1].parabolicCorrectionForZone + 1);
	} else {
		zonalCorrectionValue = value / MLTolerances[ix2].parabolicCorrectionForZone;
	}
	setNameIndexedElementValue(common.zoneCorrectionIdLit, ix2, roundToDecimal(zonalCorrectionValue, common.zonalCorrectionDisplayPrecision));
};

MLB.ronchi.zonalCorrectionEventhandler = ($thisElement) => {
	var common = MLB.ronchi.common,
		godProcess = MLB.ronchi.godProcess;

	if (+common.MLToleranceEnvelope().val() > 0) {
		alert(common.cannotChangeZonalCorrectionWhenToleranceEnvelopeMsg);
		 $thisElement.val('1');
		return;
	}
	godProcess();
};

MLB.ronchi.userZonalReadingEventHandler = ($thisElement) => {
	var common = MLB.ronchi.common,
		MLTolerances = common.MLTolerances,
		convertFromUserZonalReadingToZoneCorrection = MLB.ronchi.convertFromUserZonalReadingToZoneCorrection,
		godProcess = MLB.ronchi.godProcess,
		ix2 = $thisElement.attr('id').match(/-?\d+(\.\d+)?/)[0];

	if (+common.MLToleranceEnvelope().val() > 0) {
		alert(common.cannotChangeZonalCorrectionWhenToleranceEnvelopeMsg);
		 $thisElement.val(MLTolerances[ix2].userZonalReading);
		return;
	}
	convertFromUserZonalReadingToZoneCorrection(ix2,  $thisElement.val());

	godProcess();
};

MLB.ronchi.addEventHandlersForEachZonalErrorTableRow = () => {
    const {
        common,
        getNameIndexedElement,
        zonalCorrectionEventhandler,
        userZonalReadingEventHandler,
        godProcess
    } = MLB.ronchi;

    const handleZonalCorrection = function () {
        zonalCorrectionEventhandler($(this));
    };

    const handleUserZonalReading = function () {
        userZonalReadingEventHandler($(this));
    };

	// add in change event handlers for each zone, correction and user zonal reading
	for (let ix = 0; ix <= common.zonalErrorCount; ix++) {
		getNameIndexedElement(common.zoneIdLit, ix).change(godProcess);
		getNameIndexedElement(common.zoneCorrectionIdLit, ix).change(handleZonalCorrection);
		getNameIndexedElement(common.ZonalReadingUserIdLit, ix).change(handleUserZonalReading);
	}
};

MLB.ronchi.rgbToHex = rgb => {
	var str = '#';

	rgb.split(',').map(Number).forEach(v => {
		var n = Number(v).toString(16);
		if (v > 15) {
			str += n;
		} else {
			str += '0' + n;
		}
	});

	return str;
};

// drawing the nullRonchiBands relies on update to the null ruler calcNullRonchiBandRulers() called in computeNullRonchigram()
MLB.ronchi.drawPostNullRonchigramInformation = () => {
	var common = MLB.ronchi.common,
		context = common.nullContext,
		RonchigramSize = common.UIRonchigramSize,
		pastedImageName = common.pastedImageName().val(),
		imageIsAvailable = MLB.ronchi.imageIsAvailable,
		drawNullRonchiBandRulers = MLB.ronchi.drawNullRonchiBandRulers,
		drawZonalCircularRulers = MLB.ronchi.drawZonalCircularRulers,
		drawCentralObstructionNull = MLB.ronchi.drawCentralObstructionNull,
		noteParabolicCorrection = MLB.ronchi.noteParabolicCorrection,
		writeGratingROCOffset = MLB.ronchi.writeGratingROCOffset,
		gratingFreq = +common.gratingFreq().val(),
		uom,
		returnConcatenatedMirrorDiaFocalRatio = MLB.ronchi.returnConcatenatedMirrorDiaFocalRatio,
		point = MLB.sharedLib.point,
		drawCircle = MLB.sharedLib.drawCircle,
		mirrorDia = common.UIMirrorDia,
		ronchiCenter = point(RonchigramSize / 2, RonchigramSize / 2),
		scalingFactor = common.scalingFactor,
		mirrorRadius = mirrorDia / 2,
		scaledMirrorRadius = mirrorRadius * scalingFactor;

	drawNullRonchiBandRulers(context, RonchigramSize);
	drawZonalCircularRulers(context, RonchigramSize);
	// draw the circle that outlines mirror's aperture in the Ronchigram
	drawCircle(context, ronchiCenter, scaledMirrorRadius, 1, common.blackColor);
	// central obstruction
	drawCentralObstructionNull(context, RonchigramSize);
	// write parabolic correction which also sets the fillStyle and font
	noteParabolicCorrection(context, RonchigramSize);
	// write grating offset
	writeGratingROCOffset(context, RonchigramSize);
	// write out the software nulled line
	context.font = 'bold ' + common.fontSize + common.fontLit;
	context.fillText(common.nullLit, 2, common.fontSize);
	context.font = common.fontSize + common.fontLit;
	// and now the mirror dia + focal ratio
	context.fillText(returnConcatenatedMirrorDiaFocalRatio(), 2, common.fontSize * 2.25);
	// and the grating frequency
	context.fillText(gratingFreq + common.barsLit, 2, common.fontSize * 3.5);
	// write UOM
	if (common.inchesSelected()) {
		uom = 'inches';
	} else {
		uom = 'mm';
	}
	context.fillText(uom, 5, common.fontSize * 4.75);
	// write name
	context.fillText(pastedImageName, RonchigramSize / 2 * 1.5, RonchigramSize - common.fontSize);
	// write if image is pasted
	if (common.pastedImageActiveIsChecked() && imageIsAvailable()) {
		context.fillText(common.pastedImageLit, 0, RonchigramSize - common.fontSize);
	}
};

MLB.ronchi.displayGridsTrueFalse = (name, grid, size) => {
	var yIx,
		xIx,
		rowStr = '';

	console.log('begin ' + name + '...');
	for (yIx = 0; yIx < size; yIx++) {
		for (xIx = 0; xIx < size; xIx++) {
			rowStr += grid[yIx][xIx] ? '1' : '0';
		}
		rowStr += '\n';
	}
	console.log(rowStr);
	console.log('... end ' + name);
};

MLB.ronchi.displayGrids = (name, grid, size) => {
	var yIx,
		xIx,
		value,
		rowStr = '';

	console.log('begin ' + name + '...');
	for (yIx = 0; yIx < size; yIx++) {
		for (xIx = 0; xIx < size; xIx++) {
			value = grid[yIx][xIx];
			if (value === undefined) {
				value = '-';
			}
			rowStr += value + ', ';
		}
		rowStr += '\n';
	}
	console.log(rowStr);
	console.log('... end ' + name);
};

MLB.ronchi.createRotationCanvasAndContext = () => {
	var common = MLB.ronchi.common,
		RonchigramSize = common.UIRonchigramSize,
		rotationCanvas = document.createElement('canvas'),
		rotationContext = rotationCanvas.getContext("2d", {willReadFrequently: true});

	rotationCanvas.width = rotationCanvas.height = RonchigramSize;

	common.rotationCanvas = rotationCanvas;
	common.rotationContext = rotationContext;
};

$(window).ready(() => {
	var common = MLB.ronchi.common,
		roundToDecimal = MLB.sharedLib.roundToDecimal,
		setPastedImageInactive = MLB.ronchi.setPastedImageInactive,
		copyClipboardImage = MLB.ronchi.copyClipboardImage,
		setDropEffectToCopy = MLB.ronchi.setDropEffectToCopy,
		dragAndDropImage = MLB.ronchi.dragAndDropImage,
		removeImage = MLB.ronchi.removeImage,
		imageIsAvailable = MLB.ronchi.imageIsAvailable,
		pasteExampleRonchigram = MLB.ronchi.pasteExampleRonchigram,
		putData = MLB.ronchi.putData,
		noDataFound = MLB.ronchi.noDataFound,
		getData = MLB.ronchi.getData,
		saveCorrections = MLB.ronchi.saveCorrections,
		restoreCorrections = MLB.ronchi.restoreCorrections,
		showMatchingRonchiLocalStorageItems = MLB.ronchi.showMatchingRonchiLocalStorageItems,
		removeMatchingRonchiLocalStorageItems = MLB.ronchi.removeMatchingRonchiLocalStorageItems,
		buildZoneAndCorrectionTable = MLB.ronchi.buildZoneAndCorrectionTable,
		addEventHandlersForEachZonalErrorTableRow = MLB.ronchi.addEventHandlersForEachZonalErrorTableRow,
		godProcess = MLB.ronchi.godProcess,
		sortZonalCorrectionTableByZone = MLB.ronchi.sortZonalCorrectionTableByZone,
		cleanupZonalCorrectionTable = MLB.ronchi.cleanupZonalCorrectionTable,
		copyBandPositionsToErrorTableSetCorrectionsToOne = MLB.ronchi.copyBandPositionsToErrorTableSetCorrectionsToOne,
		copyZonalRulerToErrorTable = MLB.ronchi.copyZonalRulerToErrorTable,
		resetCorrectionFactors = MLB.ronchi.resetCorrectionFactors,
		displayMatchBandsDivNoPastedImage = MLB.ronchi.displayMatchBandsDivNoPastedImage,
		rotateImageAngleChanged = MLB.sharedLib.rotateImageAngleChanged,
		saveRotatedImage = MLB.ronchi.saveRotatedImage,
		resetRotation = MLB.ronchi.resetRotation,
		buildRonchigramMLTolerancesDivAndContexts = MLB.ronchi.buildRonchigramMLTolerancesDivAndContexts,
		createRotationCanvasAndContext = MLB.ronchi.createRotationCanvasAndContext;

	// starting values
	document.body.style.background = common.backgroundColor;
	common.UOM()[common.inches].checked = true;
	common.invertBands()[common.no].checked = true;
	common.showBullseyeZones()[common.no].checked = true;
	common.RonchiGrid()[common.no].checked = true;
	setPastedImageInactive();
	common.btnIncludeParabCorr()[common.no].checked = true;
	common.thinBands()[common.no].checked = true;
	common.pastedImageName().val(common.startingName);
	common.drawMLErrorsStrategy = common.drawMLErrorsTornadoLit;
	displayMatchBandsDivNoPastedImage();

	buildRonchigramMLTolerancesDivAndContexts();
	createRotationCanvasAndContext();

	// build and fill in zone and correction table
	buildZoneAndCorrectionTable();
	addEventHandlersForEachZonalErrorTableRow();

	// event hookups/subscribes

	common.UOM().change(() => {
		var mirrorDia = common.mirrorDia().val(),
			radiusOfCurvature = common.radiusOfCurvature().val(),
			gratingFreq = common.gratingFreq().val(),
			gratingROCOffset = common.gratingROCOffset().val(),
			gratingROCOffsetStepSize,
			sliderROCOffsetMinMax,
			centralObstruction = common.centralObstruction().val(),
			gratingFreqPrecision;

		if (common.UOM()[common.inches].checked) {
			mirrorDia /= 25.4;
			radiusOfCurvature /= 25.4;
			gratingFreq *= 25.4;
			gratingROCOffset /= 25.4;
			gratingROCOffsetStepSize = common.gratingROCOffsetChangeInches;
			sliderROCOffsetMinMax = common.sliderROCOffsetMinMaxInches;
			gratingFreqPrecision = common.gratingFreqPrecisionInches;
			centralObstruction /= 25.4;
		} else {
			mirrorDia *= 25.4;
			radiusOfCurvature *= 25.4;
			gratingFreq /= 25.4;
			gratingROCOffset *= 25.4;
			gratingROCOffsetStepSize = common.gratingROCOffsetChangeMM;
			sliderROCOffsetMinMax = common.sliderROCOffsetMinMaxMM;
			gratingFreqPrecision = common.gratingFreqPrecisionMM;
			centralObstruction *= 25.4;
		}
		common.mirrorDia().val(roundToDecimal(mirrorDia, common.mirrorDiaPrecision));
		common.radiusOfCurvature().val(roundToDecimal(radiusOfCurvature, common.radiusOfCurvaturePrecision));
		common.gratingFreq().val(roundToDecimal(gratingFreq, gratingFreqPrecision));
		common.gratingROCOffset().val(roundToDecimal(gratingROCOffset, common.gratingROCOffsetDisplayPrecision));
		common.gratingROCOffset().attr('step', gratingROCOffsetStepSize);
		common.sliderROCOffset().val(gratingROCOffset);
		common.sliderROCOffset().attr({min: -sliderROCOffsetMinMax, max: sliderROCOffsetMinMax, step: gratingROCOffsetStepSize});
		common.centralObstruction().val(roundToDecimal(centralObstruction, common.centralObstructionPrecision));

		common.UIMirrorDia = mirrorDia;
		common.UIRadiusOfCurvature = radiusOfCurvature;

		godProcess();
	});
	common.mirrorDia().change(e => {
		// keep FR, adjust RoC and FL
		var mirrorDia = e.target.value,
			focalRatio = +common.focalRatio().val(),
			radiusOfCurvature = mirrorDia * focalRatio * 2;

		common.radiusOfCurvature().val(roundToDecimal(radiusOfCurvature, common.radiusOfCurvaturePrecision));
		common.focalLength().val(roundToDecimal(mirrorDia * focalRatio, common.focalLengthPrecision));
		// zero out any central obstruction
		common.centralObstruction().val(0);

		common.UIMirrorDia = mirrorDia;
		common.UIRadiusOfCurvature = radiusOfCurvature;

		godProcess();
	});
	common.radiusOfCurvature().change(() => {
		// change FL and FR
		var mirrorDia = common.UIMirrorDia,
			radiusOfCurvature = +common.radiusOfCurvature().val();

		common.UIRadiusOfCurvature = radiusOfCurvature;
		common.focalLength().val(roundToDecimal(radiusOfCurvature / 2, common.focalLengthPrecision));
		common.focalRatio().val(roundToDecimal(radiusOfCurvature / mirrorDia / 2, common.focalRatioPrecision));
		godProcess();
	});
	common.focalLength().change(() => {
		// change RoC and FR
		var mirrorDia = common.UIMirrorDia,
			focalLength = +common.focalLength().val(),
			radiusOfCurvature = focalLength * 2;

		common.radiusOfCurvature().val(roundToDecimal(radiusOfCurvature, common.radiusOfCurvaturePrecision));
		common.UIRadiusOfCurvature = radiusOfCurvature;
		common.focalRatio().val(roundToDecimal(focalLength / mirrorDia, common.focalRatioPrecision));
		godProcess();
	});
	common.focalRatio().change(() => {
		// change RoC and FL
		var mirrorDia = common.UIMirrorDia,
			focalRatio = +common.focalRatio().val(),
			radiusOfCurvature = mirrorDia * focalRatio * 2;

		common.radiusOfCurvature().val(roundToDecimal(radiusOfCurvature, common.radiusOfCurvaturePrecision));
		common.UIRadiusOfCurvature = radiusOfCurvature;
		common.focalLength().val(roundToDecimal(radiusOfCurvature / 2, common.focalLengthPrecision));
		godProcess();
	});
	common.centralObstruction().change(godProcess);
	common.gratingFreq().change(() => {
		godProcess();
	});
	common.invertBands().change(godProcess);
	common.thinBands().change(() => {
		// if band thinning is turned off, then there's no sense in displaying the envelope
		if (common.thinBands()[common.no].checked) {
			common.MLToleranceEnvelope().val(0);
			common.wavefrontError().val(0);
		}
		godProcess();
	});
	common.MLToleranceEnvelope().change(e => {
		// bands need to be thinned
		if (e.target.value > 0 && common.thinBands()[common.no].checked) {
			common.MLToleranceEnvelope().val(0);
			common.wavefrontError().val(0);
			alert(common.toleranceDisplayMsg);
			return;
		}
		// so, if a tolerance is set, then reset the user zonal correction values to 1, otherwise they will distort not only the image but also the tolerance curves
		if (e.target.value > 0 && common.thinBands()[common.yes].checked) {
			common.wavefrontError().val(roundToDecimal(e.target.value / 7, 2));
			resetCorrectionFactors();
		}
		if (e.target.value === '0') {
			common.wavefrontError().val(0);
		}
		godProcess();
	});
	common.wavefrontError().change(e => {
		// bands need to be thinned
		if (e.target.value > 0 && common.thinBands()[common.no].checked) {
			common.MLToleranceEnvelope().val(0);
			common.wavefrontError().val(0);
			alert(common.toleranceDisplayMsg);
			return;
		}
		// so, if a tolerance is set, then reset the user zonal correction values to 1, otherwise they will distort not only the image but also the tolerance curves
		if (e.target.value > 0 && common.thinBands()[common.yes].checked) {
			common.MLToleranceEnvelope().val(7 * e.target.value);
			resetCorrectionFactors();
		}
		if (e.target.value === '0') {
			common.MLToleranceEnvelope().val(0);
		}
		godProcess();
	});
	common.RonchiGrid().change(() => {
		// set Ronchi left/right to zero
		common.RonchiBandsLeftRight().val(0);
		common.sliderRonchiBandsLeftRight().val(0);

		godProcess();
	});
	common.circularZonalRulerCount().change(godProcess);
	common.pastedImageActive().change(() => {
		if (imageIsAvailable()) {
			godProcess();
		} else {
			common.pastedImageActive()[common.no].checked = true;
			alert(common.noPastedImageMsg);
		}
	});
	common.pastedImageTransparency().change(e => {
		common.storedTransparency = e.target.value;
		godProcess();
	});
	common.pastedImageOffsetX().change(godProcess);
	common.pastedImageOffsetY().change(godProcess);
	common.rotateImageDeg().change(e => rotateImageAngleChanged(common.images[common.pastedImageLit], e.target.value, resetRotation, saveRotatedImage, godProcess));
	common.pastedImageName().change(godProcess);

	common.gratingROCOffset().change(e => {
		common.sliderROCOffset().val(e.target.value);
		godProcess();
	});
	common.sliderROCOffset().mousemove(e => {
		common.gratingROCOffset().val(e.target.value);
		godProcess();
	});
	common.sliderROCOffset().click(e => {
		common.gratingROCOffset().val(e.target.value);
		godProcess();
	});

	common.userParabolicCorrection().change(e => {
		common.sliderParabolicCorrection().val(e.target.value);
		godProcess();
	});
	common.sliderParabolicCorrection().mousemove(e => {
		common.userParabolicCorrection().val(e.target.value);
		godProcess();
	});
	common.sliderParabolicCorrection().click(e => {
		common.userParabolicCorrection().val(e.target.value);
		godProcess();
	});

	common.RonchiBandsLeftRight().change(e => {
		// turn off grid
		common.RonchiGrid()[common.no].checked = true;
		common.sliderRonchiBandsLeftRight().val(e.target.value);
		godProcess();
	});
	common.sliderRonchiBandsLeftRight().mousemove(e => {
		// turn off grid
		common.RonchiGrid()[common.no].checked = true;
		common.RonchiBandsLeftRight().val(e.target.value);
		godProcess();
	});
	common.sliderRonchiBandsLeftRight().click(e => {
		// turn off grid
		common.RonchiGrid()[common.no].checked = true;
		common.RonchiBandsLeftRight().val(e.target.value);
		godProcess();
	});

	common.btnSortZonalCorrectionTableByZone().click(() => {
		sortZonalCorrectionTableByZone();
		cleanupZonalCorrectionTable();
		godProcess();
	});
	common.btnCopyBands().click(() => {
		copyBandPositionsToErrorTableSetCorrectionsToOne();
		resetCorrectionFactors();
		godProcess();
	});
	common.btnUseZonalRuler().click(() => {
		copyZonalRulerToErrorTable();
		resetCorrectionFactors();
		godProcess();
	});
	common.btnResetCorrectionFactors().click(() => {
		saveCorrections();
		resetCorrectionFactors();
		godProcess();
	});
	common.btnSaveCorrections().click(saveCorrections);
	common.btnRestoreCorrections().click(() => {
		restoreCorrections();
		godProcess();
	});

	document.addEventListener('paste', e => {
		copyClipboardImage(e);
		godProcess();
	});
	document.addEventListener('dragover', setDropEffectToCopy);
	document.addEventListener('drop', dragAndDropImage);
	document.addEventListener('keydown', event => {
		if (event.key === 'Escape') {
			removeImage();
		}
	});

	common.btnPasteExampleRonchigram8Inside().click(() =>      { pasteExampleRonchigram(common.exampleImages.eightInside);       });
	common.btnPasteExampleRonchigram8InsideThin().click(() =>  { pasteExampleRonchigram(common.exampleImages.eightInsideThin);   });
	common.btnPasteExampleRonchigram8InsideDbl().click(() =>   { pasteExampleRonchigram(common.exampleImages.eightInsideDbl);    });
	common.btnPasteExampleRonchigram13Inside().click(() =>     { pasteExampleRonchigram(common.exampleImages.thirteenInside);    });
	common.btnPasteExampleRonchigram13Outside().click(() =>    { pasteExampleRonchigram(common.exampleImages.thirteenOutside);   });
	common.btnPasteExampleRonchigramGrid().click(() =>         { pasteExampleRonchigram(common.exampleImages.thirteenGrid);      });
	common.btnPasteExampleRonchigram16Inside().click(() =>     { pasteExampleRonchigram(common.exampleImages.sixteenInside);     });
	common.btnPasteExampleRonchigram16InsideThin().click(() => { pasteExampleRonchigram(common.exampleImages.sixteenInsideThin); });
	common.btnPasteExampleRonchigramMPinside().click(() =>     { pasteExampleRonchigram(common.exampleImages.MPinside);          });
	common.btnPasteExampleRonchigramMPinsideThin().click(() => { pasteExampleRonchigram(common.exampleImages.MPinsideThin);      });
	common.btnPasteExampleRonchigramMPinsideEnv().click(() =>  { pasteExampleRonchigram(common.exampleImages.MPinsideEnv);       });
	common.btnResetCalculator().click(() =>                    { pasteExampleRonchigram(common.exampleImages.defaults);          });

	common.btnPutData().click(putData);
	common.btnGetData().click(() => {
		if (getData()) {
			godProcess();
		} else {
			noDataFound();
		}
	});
	common.dataName().change(() => {
		getData(); // may be entering a new data name that has no saved data yet
		godProcess();
	});
	common.btnShowDataNames().click(showMatchingRonchiLocalStorageItems);
	common.btnDeleteData().click(removeMatchingRonchiLocalStorageItems);
	common.showBullseyeZones().change(godProcess);
	common.btnIncludeParabCorr().change(godProcess);

	common.btnNormalizedML().click(() => {
		common.drawMLErrorsStrategy = common.drawMLErrorsNormalizedLit;
		godProcess();
	});
	common.btnTornadoML().click(() => {
		common.drawMLErrorsStrategy = common.drawMLErrorsTornadoLit;
		godProcess();
	});

	// set zonal slope error zones to the ruler: plotRonchigramsCalcRonchiTape() which calculates the bands has not been called yet so cannot use copyBandPositionsToErrorTableSetCorrectionsToOne()
	copyZonalRulerToErrorTable();
	godProcess();
	//pasteExampleRonchigram(common.exampleImages.eightInside);
});

// end of file
