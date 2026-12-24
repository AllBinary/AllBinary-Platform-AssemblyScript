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
// import org.allbinary.media.graphics.geography.map.GeographicMapCellHistory

@global export class RaceTrackRoadsGeographicMapCellHistoryFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.RaceTrackRoadsGeographicMapCellHistoryFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RaceTrackRoadsGeographicMapCellHistoryFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); RaceTrackRoadsGeographicMapCellHistoryFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RaceTrackRoadsGeographicMapCellHistoryFactory.jclinitDone = true;
        RaceTrackRoadsGeographicMapCellHistoryFactory.jclinit_geographicMapCellHistory(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_geographicMapCellHistory: GeographicMapCellHistory | null = null;
    static get geographicMapCellHistory(): GeographicMapCellHistory | null {
        RaceTrackRoadsGeographicMapCellHistoryFactory.jclinit();
        return RaceTrackRoadsGeographicMapCellHistoryFactory.jv_geographicMapCellHistory;
    }
    static set geographicMapCellHistory(value: GeographicMapCellHistory | null) {
        RaceTrackRoadsGeographicMapCellHistoryFactory.jclinit();
        RaceTrackRoadsGeographicMapCellHistoryFactory.jv_geographicMapCellHistory = value;
    }
    static jclinit_geographicMapCellHistory(): void {
        RaceTrackRoadsGeographicMapCellHistoryFactory.jv_geographicMapCellHistory = new GeographicMapCellHistory().jinit_GeographicMapCellHistory_0();
    }
    

    jinit_RaceTrackRoadsGeographicMapCellHistoryFactory_0(): RaceTrackRoadsGeographicMapCellHistoryFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): GeographicMapCellHistory | null {
        return RaceTrackRoadsGeographicMapCellHistoryFactory.geographicMapCellHistory;
    }
}

