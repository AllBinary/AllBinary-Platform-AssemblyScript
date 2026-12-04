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
// package min3d.core
// import javax.microedition.khronos.egl.EGLConfig
// import javax.microedition.khronos.opengles.GL10

@global export interface Renderer {
    

    onSurfaceCreated(gl: GL10 | null, config: EGLConfig | null): void;
    

    onSurfaceChanged(gl: GL10 | null, width: i32, height: i32): void;
    

    onDrawFrame(gl: GL10 | null): void;
}

