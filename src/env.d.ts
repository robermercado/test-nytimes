/// <reference types="vite/client" />

declare module '*.vue' {
    import type { DefineComponent } from 'vue'
    const component: DefineComponent<{}, {}, any>
    export default component
}

// Minimal type for scrollama since @types package is not available
declare module 'scrollama' {
    type StepResponse = {
        element: Element
        index: number
        direction: 'up' | 'down'
        progress?: number
    }

    type ScrollamaInstance = {
        setup(options: {
            step: string
            offset?: number
            progress?: boolean
            debug?: boolean
            threshold?: number
            container?: string
        }): ScrollamaInstance
        onStepEnter(cb: (response: StepResponse) => void): ScrollamaInstance
        onStepExit(cb: (response: StepResponse) => void): ScrollamaInstance
        onStepProgress(cb: (response: Required<StepResponse>) => void): ScrollamaInstance
        resize(): void
        destroy(): void
    }

    function scrollama(): ScrollamaInstance
    export default scrollama
}
