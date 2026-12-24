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

@global export class NormalRaceTrackGeographicMapCellTypeFactory extends RaceTrackGeographicMapCellTypeFactory {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.NormalRaceTrackGeographicMapCellTypeFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NormalRaceTrackGeographicMapCellTypeFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); NormalRaceTrackGeographicMapCellTypeFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NormalRaceTrackGeographicMapCellTypeFactory.jclinitDone = true;
        NormalRaceTrackGeographicMapCellTypeFactory.jclinit_instanceC(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceC: NormalRaceTrackGeographicMapCellTypeFactory | null = null;
    static get instanceC(): NormalRaceTrackGeographicMapCellTypeFactory | null {
        NormalRaceTrackGeographicMapCellTypeFactory.jclinit();
        return NormalRaceTrackGeographicMapCellTypeFactory.jv_instanceC;
    }
    static set instanceC(value: NormalRaceTrackGeographicMapCellTypeFactory | null) {
        NormalRaceTrackGeographicMapCellTypeFactory.jclinit();
        NormalRaceTrackGeographicMapCellTypeFactory.jv_instanceC = value;
    }
    static jclinit_instanceC(): void {
        NormalRaceTrackGeographicMapCellTypeFactory.jv_instanceC = new NormalRaceTrackGeographicMapCellTypeFactory().jinit_NormalRaceTrackGeographicMapCellTypeFactory_0();
    }
    

    static getInstance(): NormalRaceTrackGeographicMapCellTypeFactory | null {
        return NormalRaceTrackGeographicMapCellTypeFactory.instanceC;
    }
    

    jinit_NormalRaceTrackGeographicMapCellTypeFactory_0(): NormalRaceTrackGeographicMapCellTypeFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_RaceTrackGeographicMapCellTypeFactory_0();
        { const jt = jnp<EmptyRaceRaceTrackGeographicMapCellTypeFactory | null>(EmptyRaceRaceTrackGeographicMapCellTypeFactory.getInstance()).EMPTY_CELL_TYPE; if (JThrowable.pending !== null) return this; this.EMPTY_CELL_TYPE = jt; }; if (JThrowable.pending !== null) return this;
        this.EASY_CELL_TYPE = this.EMPTY_CELL_TYPE;
        this.FINISH_LINE_ROAD_CELL_TYPE = this.DEFAULT_FINISH_LINE_ROAD_CELL_TYPE;
        return this;
    }
}

