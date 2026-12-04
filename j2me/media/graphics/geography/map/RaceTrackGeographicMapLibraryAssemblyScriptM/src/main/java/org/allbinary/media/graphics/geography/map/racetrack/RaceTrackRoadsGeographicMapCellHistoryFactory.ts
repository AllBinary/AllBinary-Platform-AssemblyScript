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
    @lazy static jv_geographicMapCellHistory: GeographicMapCellHistory | null = null;
    @lazy static js_geographicMapCellHistory: bool = false;
    static get geographicMapCellHistory(): GeographicMapCellHistory | null {
        if (!RaceTrackRoadsGeographicMapCellHistoryFactory.js_geographicMapCellHistory) {
            RaceTrackRoadsGeographicMapCellHistoryFactory.js_geographicMapCellHistory = true;
            RaceTrackRoadsGeographicMapCellHistoryFactory.jv_geographicMapCellHistory = new GeographicMapCellHistory().jinit_GeographicMapCellHistory_0();
        }
        return RaceTrackRoadsGeographicMapCellHistoryFactory.jv_geographicMapCellHistory;
    }
    static set geographicMapCellHistory(value: GeographicMapCellHistory | null) {
        RaceTrackRoadsGeographicMapCellHistoryFactory.js_geographicMapCellHistory = true;
        RaceTrackRoadsGeographicMapCellHistoryFactory.jv_geographicMapCellHistory = value;
    }
    

    jinit_RaceTrackRoadsGeographicMapCellHistoryFactory_0(): RaceTrackRoadsGeographicMapCellHistoryFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): GeographicMapCellHistory | null {
        return RaceTrackRoadsGeographicMapCellHistoryFactory.geographicMapCellHistory;
    }
}

