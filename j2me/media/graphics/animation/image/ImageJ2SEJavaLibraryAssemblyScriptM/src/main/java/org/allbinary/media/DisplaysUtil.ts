/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// package org.allbinary.media
// import java.awt.Dimension
// import java.awt.DisplayMode
// import java.awt.GraphicsDevice
// import java.awt.GraphicsEnvironment
// import java.awt.Toolkit
// import org.allbinary.graphics.PointFactory
// import org.allbinary.graphics.Rectangle

@global export class DisplaysUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.media.DisplaysUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DisplaysUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); DisplaysUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DisplaysUtil.jclinitDone = true;
        DisplaysUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: DisplaysUtil | null = null;
    static get instance(): DisplaysUtil | null {
        DisplaysUtil.jclinit();
        return DisplaysUtil.jv_instance;
    }
    static set instance(value: DisplaysUtil | null) {
        DisplaysUtil.jclinit();
        DisplaysUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        DisplaysUtil.jv_instance = new DisplaysUtil().jinit_DisplaysUtil_0();
    }

    jinit_DisplaysUtil_0(): DisplaysUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): DisplaysUtil | null {
        return DisplaysUtil.instance;
    }
    

    getPrimaryScreenSize(): Rectangle | null {
        if (JThrowable.pending !== null) return null;
        let dimension: Dimension | null = jnp(Toolkit.getDefaultToolkit()).getScreenSize(); if (JThrowable.pending !== null) return null;
        return new Rectangle().jinit_Rectangle_3(jnp<PointFactory | null>(PointFactory.getInstance()).ZERO_ZERO, dimension!.width, dimension!.height);
    }
    

    getScreenSizesAsRectangleArray(): StaticArray<Rectangle | null> | null {
        if (JThrowable.pending !== null) return null;
        let graphicsEnvironment: GraphicsEnvironment | null = GraphicsEnvironment.getLocalGraphicsEnvironment(); if (JThrowable.pending !== null) return null;
        let graphicsDeviceArray: StaticArray<GraphicsDevice | null> | null = graphicsEnvironment!.getScreenDevices(); if (JThrowable.pending !== null) return null;
        let graphicsDevice: GraphicsDevice | null = null;
        let displayMode: DisplayMode | null = null;
        let rectangle: Rectangle | null = null;
        let size: i32 = graphicsDeviceArray!.length;
        let rectangleArray: StaticArray<Rectangle | null> | null = new StaticArray<Rectangle | null>(size);
        for (let index: i32 = 0; index < size; index++) {
            graphicsDevice = JArrays.get(graphicsDeviceArray, index); if (JThrowable.pending !== null) return null;
            { const jt = graphicsDevice!.getDisplayMode(); if (JThrowable.pending !== null) return null; displayMode = jt; }; if (JThrowable.pending !== null) return null;
            { const jt = new Rectangle().jinit_Rectangle_3(jnp<PointFactory | null>(PointFactory.getInstance()).ZERO_ZERO, displayMode!.getWidth(), displayMode!.getHeight()); if (JThrowable.pending !== null) return null; rectangle = jt; }; if (JThrowable.pending !== null) return null;
            JArrays.put(rectangleArray, index, rectangle); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return rectangleArray;
    }
}

