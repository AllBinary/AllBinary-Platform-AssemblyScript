/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.media.graphics.geography.map.racetrack
// import org.allbinary.string.CommonStrings
// import org.allbinary.media.graphics.geography.pathfinding.PathFindingNodeCostInfoData

@global export class EmptyRaceRaceTrackGeographicMapCellTypeFactory extends RaceTrackGeographicMapCellTypeFactory {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.EmptyRaceRaceTrackGeographicMapCellTypeFactory";
    }
    @lazy static jv_instanceC: EmptyRaceRaceTrackGeographicMapCellTypeFactory | null = null;
    @lazy static js_instanceC: bool = false;
    static get instanceC(): EmptyRaceRaceTrackGeographicMapCellTypeFactory | null {
        if (!EmptyRaceRaceTrackGeographicMapCellTypeFactory.js_instanceC) {
            EmptyRaceRaceTrackGeographicMapCellTypeFactory.js_instanceC = true;
            EmptyRaceRaceTrackGeographicMapCellTypeFactory.jv_instanceC = new EmptyRaceRaceTrackGeographicMapCellTypeFactory().jinit_EmptyRaceRaceTrackGeographicMapCellTypeFactory_0();
        }
        return EmptyRaceRaceTrackGeographicMapCellTypeFactory.jv_instanceC;
    }
    static set instanceC(value: EmptyRaceRaceTrackGeographicMapCellTypeFactory | null) {
        EmptyRaceRaceTrackGeographicMapCellTypeFactory.js_instanceC = true;
        EmptyRaceRaceTrackGeographicMapCellTypeFactory.jv_instanceC = value;
    }
    

    static getInstance(): EmptyRaceRaceTrackGeographicMapCellTypeFactory | null {
        return EmptyRaceRaceTrackGeographicMapCellTypeFactory.instanceC;
    }
    

    jinit_EmptyRaceRaceTrackGeographicMapCellTypeFactory_0(): EmptyRaceRaceTrackGeographicMapCellTypeFactory {
        super.jinit_RaceTrackGeographicMapCellTypeFactory_0();
        let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return this;
        this.EMPTY_CELL_TYPE = new RaceTrackGeographicMapCellType().jinit_RaceTrackGeographicMapCellType_4(commonStrings!.EMPTY, 0, PathFindingNodeCostInfoData.getInstance()!.MAX_NODE_COST, 1); if (JThrowable.pending !== null) return this;
        this.EASY_CELL_TYPE = new RaceTrackGeographicMapCellType().jinit_RaceTrackGeographicMapCellType_4("Easy", 19, 1, 0); if (JThrowable.pending !== null) return this;
        this.FINISH_LINE_ROAD_CELL_TYPE = this.DEFAULT_FINISH_LINE_ROAD_CELL_TYPE;
        return this;
    }
}

