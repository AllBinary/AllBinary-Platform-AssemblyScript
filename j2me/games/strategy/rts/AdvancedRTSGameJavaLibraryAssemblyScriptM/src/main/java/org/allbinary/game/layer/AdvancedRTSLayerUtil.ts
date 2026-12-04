/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2002 AllBinary 
 *  
 * By agreeing to this license you and any business entity you represent are 
 * legally bound to the AllBinary Open License Version 1 legal agreement. 
 *  
 * You may obtain the AllBinary Open License Version 1 legal agreement from 
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository. 
 *  
 * Created By: Travis Berthelot  
 */
// Generated Code Do Not Modify
// package org.allbinary.game.layer
// import org.allbinary.game.layer.waypoint.WorkWaypoint
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.media.graphics.geography.map.racetrack.BaseRaceTrackGeographicMap
// import org.allbinary.util.ABHashtable

@global export class AdvancedRTSLayerUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.AdvancedRTSLayerUtil";
    }
    @lazy static jv_instance: AdvancedRTSLayerUtil | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): AdvancedRTSLayerUtil | null {
        if (!AdvancedRTSLayerUtil.js_instance) {
            AdvancedRTSLayerUtil.js_instance = true;
            AdvancedRTSLayerUtil.jv_instance = new AdvancedRTSLayerUtil().jinit_AdvancedRTSLayerUtil_0();
        }
        return AdvancedRTSLayerUtil.jv_instance;
    }
    static set instance(value: AdvancedRTSLayerUtil | null) {
        AdvancedRTSLayerUtil.js_instance = true;
        AdvancedRTSLayerUtil.jv_instance = value;
    }

    jinit_AdvancedRTSLayerUtil_0(): AdvancedRTSLayerUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): AdvancedRTSLayerUtil | null {
        return AdvancedRTSLayerUtil.instance;
    }
    

    createFakeRTSLayerHashtable(baseRaceTrackGeographicMap: BaseRaceTrackGeographicMap | null): ABHashtable | null {
        let hashtable: ABHashtable | null = RTSLayerUtil.getInstance()!.createFakeRTSLayerHashtable(baseRaceTrackGeographicMap); if (JThrowable.pending !== null) return null;
        hashtable!.put(WorkWaypoint.ID, SmallIntegerSingletonFactory.getInstance()!.getAt(50)); if (JThrowable.pending !== null) return null;
        return hashtable;
    }
}

