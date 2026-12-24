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
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.util.event.AllBinaryEventObject

@global export class RTSLayerEvent extends AllBinaryEventObject {

    jclassName(): string {
        return "org.allbinary.game.layer.RTSLayerEvent";
    }
    rtsLayer: PathFindingLayerInterface | null = null;

    jfields_RTSLayerEvent(): void {
    this.rtsLayer = NullPathFindingLayer.NULL_PATH_FINDING_LAYER;
    }
    

    jinit_RTSLayerEvent_1(rtsLayer: PathFindingLayerInterface | null): RTSLayerEvent {
        if (JThrowable.pending !== null) return this;
        super.jinit_AllBinaryEventObject_1(rtsLayer);
        this.jfields_RTSLayerEvent();
        return this;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append("RTSLayerEvent: \n"); if (JThrowable.pending !== null) return null;
        stringBuffer!.append("RTSLayer: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(JObject.jtoString(this.getRtsLayer())); if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
    

    getRtsLayer(): PathFindingLayerInterface | null {
        return this.rtsLayer;
    }
    

    setRtsLayer(rtsLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.rtsLayer = rtsLayer;
    }
}

