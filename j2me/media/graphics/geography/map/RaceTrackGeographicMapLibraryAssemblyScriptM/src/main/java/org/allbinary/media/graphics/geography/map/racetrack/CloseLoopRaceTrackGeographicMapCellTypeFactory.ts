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

@global export class CloseLoopRaceTrackGeographicMapCellTypeFactory extends RaceTrackGeographicMapCellTypeFactory {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.CloseLoopRaceTrackGeographicMapCellTypeFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CloseLoopRaceTrackGeographicMapCellTypeFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); CloseLoopRaceTrackGeographicMapCellTypeFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CloseLoopRaceTrackGeographicMapCellTypeFactory.jclinitDone = true;
        CloseLoopRaceTrackGeographicMapCellTypeFactory.jclinit_instanceC(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceC: CloseLoopRaceTrackGeographicMapCellTypeFactory | null = null;
    static get instanceC(): CloseLoopRaceTrackGeographicMapCellTypeFactory | null {
        CloseLoopRaceTrackGeographicMapCellTypeFactory.jclinit();
        return CloseLoopRaceTrackGeographicMapCellTypeFactory.jv_instanceC;
    }
    static set instanceC(value: CloseLoopRaceTrackGeographicMapCellTypeFactory | null) {
        CloseLoopRaceTrackGeographicMapCellTypeFactory.jclinit();
        CloseLoopRaceTrackGeographicMapCellTypeFactory.jv_instanceC = value;
    }
    static jclinit_instanceC(): void {
        CloseLoopRaceTrackGeographicMapCellTypeFactory.jv_instanceC = new CloseLoopRaceTrackGeographicMapCellTypeFactory().jinit_CloseLoopRaceTrackGeographicMapCellTypeFactory_0();
    }
    

    static getInstance(): CloseLoopRaceTrackGeographicMapCellTypeFactory | null {
        return CloseLoopRaceTrackGeographicMapCellTypeFactory.instanceC;
    }
    

    jinit_CloseLoopRaceTrackGeographicMapCellTypeFactory_0(): CloseLoopRaceTrackGeographicMapCellTypeFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_RaceTrackGeographicMapCellTypeFactory_0();
        { const jt = jnp<EmptyRaceRaceTrackGeographicMapCellTypeFactory | null>(EmptyRaceRaceTrackGeographicMapCellTypeFactory.getInstance()).EMPTY_CELL_TYPE; if (JThrowable.pending !== null) return this; this.EMPTY_CELL_TYPE = jt; }; if (JThrowable.pending !== null) return this;
        this.EASY_CELL_TYPE = this.EMPTY_CELL_TYPE;
        this.FINISH_LINE_ROAD_CELL_TYPE = this.START_LINE_ROAD_CELL_TYPE;
        return this;
    }
}

