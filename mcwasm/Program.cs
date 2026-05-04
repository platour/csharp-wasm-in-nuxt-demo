using System.Runtime.Versioning;
using System.Runtime.InteropServices.JavaScript;

[assembly: SupportedOSPlatform("browser")]

public static class Program
{
    public static void Main()
    {
    }
}

public static partial class MonteCarloPi
{
    [JSExport]
    public static async Task<double> EstimatePi(int sampleCount, int reportIntervalMs)
    {
        int pointsInsideCircle = 0;
        var sw = System.Diagnostics.Stopwatch.StartNew();

        for (int index = 0; index < sampleCount; index++)
        {
            double x = Random.Shared.NextDouble();
            double y = Random.Shared.NextDouble();

            if ((x * x) + (y * y) <= 1.0)
            {
                pointsInsideCircle++;
            }

            if (reportIntervalMs > 0 && sw.ElapsedMilliseconds >= reportIntervalMs)
            {
                float percentProgress = (float)(index + 1) / sampleCount * 100;
                ReportProgress(percentProgress);
                await Task.Yield();
                sw.Restart();
            }
        }

        return 4.0 * pointsInsideCircle / sampleCount;
    }

    // JavaScript must supply a function matching this signature via setModuleImports:
    // setModuleImports('MonteCarloPi', {
    //     reportProgress: (percentProgress: number) => { ... }
    // })
    [JSImport("reportProgress", "MonteCarloPi")]
    internal static partial void ReportProgress(float percentProgress);
}
