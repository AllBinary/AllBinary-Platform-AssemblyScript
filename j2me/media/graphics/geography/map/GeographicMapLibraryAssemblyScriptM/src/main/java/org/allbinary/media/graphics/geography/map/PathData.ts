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
// package org.allbinary.media.graphics.geography.map

@global export class PathData extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.PathData";
    }
    @lazy static jv_instance: PathData | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): PathData | null {
        if (!PathData.js_instance) {
            PathData.js_instance = true;
            PathData.jv_instance = new PathData().jinit_PathData_0();
        }
        return PathData.jv_instance;
    }
    static set instance(value: PathData | null) {
        PathData.js_instance = true;
        PathData.jv_instance = value;
    }
    OFFSET: i32 = 0;

    jfields_PathData(): void {
    this.OFFSET = 400;
    }

    jinit_PathData_0(): PathData {
        super.jinit_JObject_0();
        this.jfields_PathData();
        return this;
    }
    

    static getInstance(): PathData | null {
        return PathData.instance;
    }
}

