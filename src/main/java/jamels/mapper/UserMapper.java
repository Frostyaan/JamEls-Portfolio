package jamels.mapper;

import jamels.dto.UserRequest;
import jamels.dto.UserResponse;
import jamels.model.User;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {

    public User toModel(UserRequest request) {
        User user = new User();
        user.setName(request.name());
        user.setSurname(request.surname());
        user.setPhone(request.phone());
        return user;
    }

    public UserResponse toResponse(User user) {
        return new UserResponse(user.getId(), user.getName(), user.getSurname(), user.getPhone());
    }
}
