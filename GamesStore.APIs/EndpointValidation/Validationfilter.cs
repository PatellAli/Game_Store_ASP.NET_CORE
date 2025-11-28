using System.ComponentModel.DataAnnotations;

namespace GamesStore.APIs.EndpointValidation;

public class Validationfilter<T> : IEndpointFilter
{
    public ValueTask<object?> InvokeAsync(EndpointFilterInvocationContext context, EndpointFilterDelegate next)
    {
        var model = context.Arguments.OfType<T>().FirstOrDefault();
        if (model is null)
        {
            return ValueTask.FromResult<object?>(Results.BadRequest("Invalid request body"));
        }

        var validationResults = new List<ValidationResult>();
        var validationContext = new ValidationContext(model!);

        bool isValid = Validator.TryValidateObject(model!, validationContext, validationResults, true);

        if (!isValid)
        {
            var errors = validationResults
                .GroupBy(x => x.MemberNames.FirstOrDefault() ?? "")
                .ToDictionary(g => g.Key, g => g.Select(x => x.ErrorMessage ?? "").ToArray());

            return ValueTask.FromResult<object?>(Results.ValidationProblem(errors));
        }

        return next(context);

    }
}
