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

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (EmptyRaceRaceTrackGeographicMapCellTypeFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); EmptyRaceRaceTrackGeographicMapCellTypeFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        EmptyRaceRaceTrackGeographicMapCellTypeFactory.jclinitDone = true;
        EmptyRaceRaceTrackGeographicMapCellTypeFactory.jclinit_instanceC(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceC: EmptyRaceRaceTrackGeographicMapCellTypeFactory | null = null;
    static get instanceC(): EmptyRaceRaceTrackGeographicMapCellTypeFactory | null {
        EmptyRaceRaceTrackGeographicMapCellTypeFactory.jclinit();
        return EmptyRaceRaceTrackGeographicMapCellTypeFactory.jv_instanceC;
    }
    static set instanceC(value: EmptyRaceRaceTrackGeographicMapCellTypeFactory | null) {
        EmptyRaceRaceTrackGeographicMapCellTypeFactory.jclinit();
        EmptyRaceRaceTrackGeographicMapCellTypeFactory.jv_instanceC = value;
    }
    static jclinit_instanceC(): void {
        EmptyRaceRaceTrackGeographicMapCellTypeFactory.jv_instanceC = new EmptyRaceRaceTrackGeographicMapCellTypeFactory().jinit_EmptyRaceRaceTrackGeographicMapCellTypeFactory_0();
    }
    

    static getInstance(): EmptyRaceRaceTrackGeographicMapCellTypeFactory | null {
        return EmptyRaceRaceTrackGeographicMapCellTypeFactory.instanceC;
    }
    

    jinit_EmptyRaceRaceTrackGeographicMapCellTypeFactory_0(): EmptyRaceRaceTrackGeographicMapCellTypeFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_RaceTrackGeographicMapCellTypeFactory_0();
        let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return this;
        { const jt = new RaceTrackGeographicMapCellType().jinit_RaceTrackGeographicMapCellType_4(commonStrings!.EMPTY, 0, jnp<PathFindingNodeCostInfoData | null>(PathFindingNodeCostInfoData.getInstance()).MAX_NODE_COST, 1); if (JThrowable.pending !== null) return this; this.EMPTY_CELL_TYPE = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new RaceTrackGeographicMapCellType().jinit_RaceTrackGeographicMapCellType_4("Easy", 19, 1, 0); if (JThrowable.pending !== null) return this; this.EASY_CELL_TYPE = jt; }; if (JThrowable.pending !== null) return this;
        this.FINISH_LINE_ROAD_CELL_TYPE = this.DEFAULT_FINISH_LINE_ROAD_CELL_TYPE;
        return this;
    }
}

